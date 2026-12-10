import { afterEach, beforeEach, describe, expect, mock, test } from 'bun:test';
import { SESSION_VISITOR } from '../../constants';
import { proxyConfessions } from '../confessions-proxy';
import { sealVisitorId, VISITOR_COOKIE } from '../visitor-cookie';

const originalFetch = globalThis.fetch;
const originalBackend = process.env.BACKEND_API_URL;
const originalSecret = process.env.VISITOR_COOKIE_SECRET;
const visitorCookie = () => `${VISITOR_COOKIE}=${sealVisitorId('visitor-a')}`;
const origin = 'http://confessions.test';
const privateBackend = 'https://private-upstream.example';
let sentUrl = '';
let sentOptions: RequestInit | undefined;
let upstream: () => Response | Promise<Response>;

beforeEach(() => {
  process.env.BACKEND_API_URL = privateBackend;
  process.env.VISITOR_COOKIE_SECRET = 'test-secret-with-enough-length';
  sentUrl = '';
  sentOptions = undefined;
  upstream = () => Response.json({ items: [], nextCursor: null });
  globalThis.fetch = mock(async (input: string | URL | Request, init?: RequestInit) => {
    sentUrl = String(input);
    sentOptions = init;
    return upstream();
  }) as typeof fetch;
});
afterEach(() => {
  globalThis.fetch = originalFetch;
  if (originalBackend === undefined) delete process.env.BACKEND_API_URL;
  else process.env.BACKEND_API_URL = originalBackend;
  if (originalSecret === undefined) delete process.env.VISITOR_COOKIE_SECRET;
  else process.env.VISITOR_COOKIE_SECRET = originalSecret;
});

function createRequest(
  body = JSON.stringify({ content: 'x'.repeat(100), visitorId: SESSION_VISITOR }),
  extra: Record<string, string> = { cookie: visitorCookie() }
) {
  return new Request(`${origin}/api/confessions/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', origin, cookie: visitorCookie(), ...extra },
    body
  });
}

describe('same-origin Confessions server', () => {
  test('forwards only fixed endpoint and trusted request metadata', async () => {
    upstream = () => Response.json({ id: 'created' }, { status: 201, headers: { 'X-Upstream': privateBackend } });
    const response = await proxyConfessions(
      createRequest(undefined, {
        'user-agent': 'test-browser',
        'x-forwarded-for': 'spoofed',
        authorization: 'not-forwarded'
      }),
      'create',
      '127.0.0.8'
    );
    expect(response.status).toBe(201);
    expect(sentUrl).toBe(`${privateBackend}/api/confessions/`);
    const headers = new Headers(sentOptions?.headers);
    expect(headers.get('x-forwarded-for')).toBe('127.0.0.8');
    expect(headers.get('user-agent')).toBe('test-browser');
    expect(headers.get('cookie')).toBeNull();
    expect(headers.get('authorization')).toBeNull();
    expect(JSON.parse(String(sentOptions?.body)).visitorId).toBe('visitor-a');
    expect(response.headers.get('X-Upstream')).toBeNull();
    expect(response.headers.get('Cache-Control')).toBe('private, no-store');
  });
  test('hide targets only the validated confession id with the cookie visitor', async () => {
    const id = '3f2b8c1e-5d4a-4e6b-9c7d-1a2b3c4d5e6f';
    upstream = () => new Response(null, { status: 204 });
    const hideRequest = (headers: Record<string, string> = {}) =>
      new Request(`${origin}/api/confessions/mine/${id}/hide?visitorId=spoofed`, {
        method: 'POST',
        headers: { origin, cookie: visitorCookie(), ...headers }
      });
    const response = await proxyConfessions(hideRequest(), 'hide', undefined, id);
    expect(response.status).toBe(204);
    expect(await response.text()).toBe('');
    expect(sentOptions?.method).toBe('POST');
    expect(sentUrl).toBe(`${privateBackend}/api/confessions/mine/${id}/hide?visitorId=visitor-a`);

    sentUrl = '';
    expect((await proxyConfessions(hideRequest(), 'hide', undefined, '../../admin')).status).toBe(400);
    expect((await proxyConfessions(hideRequest(), 'hide')).status).toBe(400);
    expect(
      (await proxyConfessions(hideRequest({ origin: 'https://evil.example' }), 'hide', undefined, id)).status
    ).toBe(403);
    expect((await proxyConfessions(hideRequest({ cookie: '' }), 'hide', undefined, id)).status).toBe(400);
    expect(sentUrl).toBe('');

    upstream = () => Response.json({ message: 'Confession not found' }, { status: 404 });
    const missing = await proxyConfessions(hideRequest(), 'hide', undefined, id);
    expect(missing.status).toBe(404);
    expect((await missing.json()).message).toContain('Không tìm thấy');
  });
  test('cancel forwards the validated id and maps a decided confession to 409', async () => {
    const id = '3f2b8c1e-5d4a-4e6b-9c7d-1a2b3c4d5e6f';
    const cancelRequest = () =>
      new Request(`${origin}/api/confessions/mine/${id}/cancel`, {
        method: 'POST',
        headers: { origin, cookie: visitorCookie() }
      });
    upstream = () => new Response(null, { status: 204 });
    const response = await proxyConfessions(cancelRequest(), 'cancel', undefined, id);
    expect(response.status).toBe(204);
    expect(sentUrl).toBe(`${privateBackend}/api/confessions/mine/${id}/cancel?visitorId=visitor-a`);
    expect((await proxyConfessions(cancelRequest(), 'cancel', undefined, 'not-an-id')).status).toBe(400);

    upstream = () => Response.json({ message: 'Confession is no longer pending' }, { status: 409 });
    const decided = await proxyConfessions(cancelRequest(), 'cancel', undefined, id);
    expect(decided.status).toBe(409);
    expect((await decided.json()).message).toContain('không thể huỷ');
  });
  test('mine takes the visitor from the cookie and allows only its documented query parameters', async () => {
    const response = await proxyConfessions(
      new Request(
        `${origin}/api/confessions/mine?visitorId=spoofed&cursor=opaque&limit=10&target=https://evil.example`,
        { headers: { cookie: visitorCookie() } }
      ),
      'mine'
    );
    expect(response.status).toBe(200);
    expect(sentUrl).toBe(`${privateBackend}/api/confessions/mine?visitorId=visitor-a&cursor=opaque&limit=10`);
  });
  test('mine requires a valid visitor cookie and never trusts a browser-supplied visitorId', async () => {
    expect((await proxyConfessions(new Request(`${origin}/api/confessions/mine?visitorId=a`), 'mine')).status).toBe(
      400
    );
    const tampered = new Request(`${origin}/api/confessions/mine`, {
      headers: { cookie: `${visitorCookie()}x` }
    });
    expect((await proxyConfessions(tampered, 'mine')).status).toBe(400);
    delete process.env.VISITOR_COOKIE_SECRET;
    const unconfigured = await proxyConfessions(new Request(`${origin}/api/confessions/mine`), 'mine');
    expect(unconfigured.status).toBe(503);
    expect(await unconfigured.json()).toEqual({ message: 'Có lỗi xảy ra.' });
    expect(sentUrl).toBe('');
  });
  test('create replaces the session marker with the cookie visitor and drops spoofed ids', async () => {
    await proxyConfessions(
      createRequest(JSON.stringify({ content: 'x'.repeat(100), visitorId: 'spoofed-id' })),
      'create'
    );
    expect(JSON.parse(String(sentOptions?.body))).toEqual({ content: 'x'.repeat(100) });
    await proxyConfessions(createRequest(JSON.stringify({ content: 'x'.repeat(100) })), 'create');
    expect(JSON.parse(String(sentOptions?.body))).toEqual({ content: 'x'.repeat(100) });
    sentUrl = '';
    const missingCookie = await proxyConfessions(createRequest(undefined, { cookie: '' }), 'create');
    expect(missingCookie.status).toBe(400);
    expect(await missingCookie.json()).toEqual({ message: 'Có lỗi xảy ra.' });
    expect(sentUrl).toBe('');
  });
  test('strips visitorId, ipHash, userAgent and internal fields from public responses while preserving staff nickname', async () => {
    upstream = () =>
      Response.json({
        items: [
          {
            id: 'c1',
            content: 'Hello',
            status: 'published',
            statusAppliedAt: '2026-11-30T10:00:00.000Z',
            statusAppliedBy: { kind: 'staff', nickname: 'Mây', id: 'staff-secret' },
            visitorId: 'visitor-secret',
            ipHash: 'ip-secret',
            userAgent: 'UA-secret',
            mediaCount: 1,
            updatedAt: '2026-11-30T10:00:00.000Z',
            categories: [{ id: 'cat', name: 'Internal', isActive: true }],
            createdAt: '2026-11-30T09:00:00.000Z',
            media: [
              {
                id: 'm1',
                confessionId: 'c1',
                publicId: 'cld/secret',
                type: 'image',
                url: 'https://cdn/1.png',
                bytes: 512,
                position: 0,
                width: 100
              }
            ]
          }
        ],
        nextCursor: null
      });
    const response = await proxyConfessions(
      new Request(`${origin}/api/confessions/mine`, { headers: { cookie: visitorCookie() } }),
      'mine'
    );
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({
      items: [
        {
          id: 'c1',
          content: 'Hello',
          status: 'published',
          statusAppliedAt: '2026-11-30T10:00:00.000Z',
          statusAppliedBy: { kind: 'staff', nickname: 'Mây' },
          createdAt: '2026-11-30T09:00:00.000Z',
          media: [{ id: 'm1', type: 'image', url: 'https://cdn/1.png', bytes: 512, position: 0 }]
        }
      ],
      nextCursor: null
    });
  });
  test('signature is POST to the fixed upstream endpoint', async () => {
    await proxyConfessions(new Request(`${origin}/api/confessions/upload/signature`, { method: 'POST' }), 'signature');
    expect(sentUrl).toBe(`${privateBackend}/api/confessions/upload/signature`);
  });
  test('rejects foreign origin and wrong methods before forwarding', async () => {
    expect(
      (await proxyConfessions(createRequest(undefined, { origin: 'https://foreign.example' }), 'create')).status
    ).toBe(403);
    expect((await proxyConfessions(new Request(origin), 'create')).status).toBe(405);
    expect(sentUrl).toBe('');
  });
  test('does not accept form encoding', async () => {
    expect(
      (await proxyConfessions(createRequest('x=y', { 'Content-Type': 'application/x-www-form-urlencoded' }), 'create'))
        .status
    ).toBe(400);
    expect(sentUrl).toBe('');
  });
  test('forwards long Unicode confessions without a character or 64 KB cap', async () => {
    const content = 'Nội dung dài. '.repeat(10_000);
    upstream = () => Response.json({ content }, { status: 201 });
    const response = await proxyConfessions(
      createRequest(JSON.stringify({ content, visitorId: SESSION_VISITOR })),
      'create'
    );
    expect(response.status).toBe(201);
    expect(JSON.parse(String(sentOptions?.body)).content).toBe(content);
  });
  test('fails safely when private configuration is missing or invalid', async () => {
    delete process.env.BACKEND_API_URL;
    expect((await proxyConfessions(createRequest(), 'create')).status).toBe(503);
    process.env.BACKEND_API_URL = 'file:///etc/passwd';
    expect((await proxyConfessions(createRequest(), 'create')).status).toBe(503);
    process.env.BACKEND_API_URL = 'not a URL';
    expect((await proxyConfessions(createRequest(), 'create')).status).toBe(503);
    expect(sentUrl).toBe('');
  });
  for (const status of [400, 403, 422, 429, 500]) {
    test(`preserves ${status} without exposing upstream error details`, async () => {
      upstream = () => Response.json({ message: privateBackend, stack: 'internal stack' }, { status });
      const response = await proxyConfessions(createRequest(), 'create');
      expect(response.status).toBe(status);
      const text = await response.text();
      expect(text).not.toContain(privateBackend);
      expect(text).not.toContain('internal stack');
    });
  }
  test('does not follow or expose upstream redirects', async () => {
    upstream = () => new Response(null, { status: 302, headers: { Location: privateBackend } });
    const response = await proxyConfessions(createRequest(), 'create');
    expect(response.status).toBe(502);
    expect(response.headers.get('Location')).toBeNull();
    expect(sentOptions?.redirect).toBe('manual');
  });
  test('handles malformed responses, network errors and timeouts', async () => {
    upstream = () => new Response('not json');
    expect((await proxyConfessions(createRequest(), 'create')).status).toBe(502);
    upstream = () => {
      throw new Error(`connect ${privateBackend}`);
    };
    expect((await proxyConfessions(createRequest(), 'create')).status).toBe(502);
    upstream = () => {
      throw new DOMException('timed out', 'TimeoutError');
    };
    expect((await proxyConfessions(createRequest(), 'create')).status).toBe(504);
  });

  test('feedback forwards with optional cookie visitor, drops spoofed visitorId, and sanitizes response', async () => {
    const feedbackReq = (body: unknown, extra: Record<string, string> = {}) =>
      new Request(`${origin}/api/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', origin, cookie: visitorCookie(), ...extra },
        body: typeof body === 'string' ? body : JSON.stringify(body)
      });

    upstream = () =>
      Response.json(
        {
          id: 'fb-1',
          rating: 5,
          message: 'Mượt',
          createdAt: '2026-12-07T10:00:00.000Z',
          visitorId: 'visitor-secret',
          ipHash: 'ip-secret',
          userAgent: 'ua-secret'
        },
        { status: 201 }
      );

    const withCookie = await proxyConfessions(
      feedbackReq({ rating: 5, message: 'Mượt', visitorId: 'spoofed' }),
      'feedback',
      '127.0.0.9'
    );
    expect(withCookie.status).toBe(201);
    expect(sentUrl).toBe(`${privateBackend}/api/feedback`);
    expect(JSON.parse(String(sentOptions?.body))).toEqual({
      rating: 5,
      message: 'Mượt',
      visitorId: 'visitor-a'
    });
    expect(await withCookie.json()).toEqual({
      id: 'fb-1',
      rating: 5,
      message: 'Mượt',
      createdAt: '2026-12-07T10:00:00.000Z'
    });

    const withoutCookie = await proxyConfessions(
      feedbackReq({ rating: 4, visitorId: 'spoofed' }, { cookie: '' }),
      'feedback',
      '127.0.0.9'
    );
    expect(withoutCookie.status).toBe(201);
    expect(JSON.parse(String(sentOptions?.body))).toEqual({ rating: 4 });

    expect(
      (await proxyConfessions(feedbackReq({ rating: 5 }, { origin: 'https://evil.example' }), 'feedback')).status
    ).toBe(403);
    expect((await proxyConfessions(feedbackReq('x=y', { 'Content-Type': 'text/plain' }), 'feedback')).status).toBe(400);
    expect((await proxyConfessions(new Request(`${origin}/api/feedback`, { method: 'GET' }), 'feedback')).status).toBe(
      405
    );

    upstream = () => Response.json({ message: 'Too many' }, { status: 429 });
    const rateLimited = await proxyConfessions(feedbackReq({ rating: 5 }), 'feedback');
    expect(rateLimited.status).toBe(429);
    expect((await rateLimited.json()).message).toContain('góp ý');
  });
});
