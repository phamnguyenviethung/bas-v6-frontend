import { afterEach, beforeEach, describe, expect, mock, test } from 'bun:test';
import { proxyConfessions } from '../confessions-proxy';

const originalFetch = globalThis.fetch;
const originalBackend = process.env.BACKEND_API_URL;
const origin = 'http://confessions.test';
const privateBackend = 'https://private-upstream.example';
let sentUrl = '';
let sentOptions: RequestInit | undefined;
let upstream: () => Response | Promise<Response>;

beforeEach(() => {
  process.env.BACKEND_API_URL = privateBackend;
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
});

function createRequest(
  body = JSON.stringify({ content: 'x'.repeat(100), visitorId: 'visitor-a' }),
  extra: Record<string, string> = {}
) {
  return new Request(`${origin}/api/confessions/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', origin, ...extra },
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
        authorization: 'not-forwarded',
        cookie: 'not-forwarded'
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
  test('mine allows only its documented query parameters', async () => {
    const response = await proxyConfessions(
      new Request(`${origin}/api/confessions/mine?visitorId=a&cursor=opaque&limit=10&target=https://evil.example`),
      'mine'
    );
    expect(response.status).toBe(200);
    expect(sentUrl).toBe(`${privateBackend}/api/confessions/mine?visitorId=a&cursor=opaque&limit=10`);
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
    const response = await proxyConfessions(new Request(`${origin}/api/confessions/mine?visitorId=a`), 'mine');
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
      createRequest(JSON.stringify({ content, visitorId: 'long-content-browser' })),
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
});
