import { afterEach, beforeEach, describe, expect, test } from 'bun:test';
import { readVisitorId, sealVisitorId, VISITOR_COOKIE } from '../visitor-cookie';
import { visitorIdentityResponse } from '../visitor-identity';

const origin = 'https://confessions.test';
const originalSecret = process.env.VISITOR_COOKIE_SECRET;

beforeEach(() => {
  process.env.VISITOR_COOKIE_SECRET = 'test-secret-with-enough-length';
});
afterEach(() => {
  if (originalSecret === undefined) delete process.env.VISITOR_COOKIE_SECRET;
  else process.env.VISITOR_COOKIE_SECRET = originalSecret;
});

const claim = (body: unknown, headers: Record<string, string> = {}) =>
  new Request(`${origin}/api/confessions/identity`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', origin, ...headers },
    body: JSON.stringify(body)
  });

describe('visitor cookie', () => {
  test('seals an opaque value that round-trips and rejects tampering or another secret', () => {
    const token = sealVisitorId('a1b2c3d4e5f6')!;
    expect(token).not.toContain('a1b2c3d4e5f6');
    const read = (value: string) =>
      readVisitorId(new Request(origin, { headers: { cookie: `x=1; ${VISITOR_COOKIE}=${value}` } }));
    expect(read(token)).toBe('a1b2c3d4e5f6');
    expect(read(`${token.slice(0, -2)}AA`)).toBeUndefined();
    process.env.VISITOR_COOKIE_SECRET = 'another-secret-with-enough-length';
    expect(read(token)).toBeUndefined();
  });
  test('refuses to seal without a long enough secret or with an invalid id', () => {
    expect(sealVisitorId('bad id!')).toBeUndefined();
    process.env.VISITOR_COOKIE_SECRET = 'short';
    expect(sealVisitorId('a1b2c3d4e5f6')).toBeUndefined();
  });
});

describe('visitor identity route', () => {
  test('claim sets an HttpOnly cookie scoped to the API and does not echo the id', async () => {
    const response = await visitorIdentityResponse(claim({ visitorId: 'a1b2c3d4e5f6' }));
    expect(response.status).toBe(204);
    const cookie = response.headers.get('set-cookie')!;
    expect(cookie).toStartWith(`${VISITOR_COOKIE}=`);
    expect(cookie).toContain('HttpOnly');
    expect(cookie).toContain('SameSite=Lax');
    expect(cookie).toContain('Path=/api/confessions');
    expect(cookie).toContain('Secure');
    expect(cookie).not.toContain('a1b2c3d4e5f6');
    const ready = await visitorIdentityResponse(
      new Request(`${origin}/api/confessions/identity`, { headers: { cookie: cookie.split(';')[0] } })
    );
    expect(await ready.json()).toEqual({ ready: true });
  });
  test('GET reports not ready without a cookie', async () => {
    const response = await visitorIdentityResponse(new Request(`${origin}/api/confessions/identity`));
    expect(await response.json()).toEqual({ ready: false });
  });
  test('rejects invalid ids, foreign origins and missing configuration', async () => {
    expect((await visitorIdentityResponse(claim({ visitorId: 'bad id!' }))).status).toBe(400);
    expect((await visitorIdentityResponse(claim({}))).status).toBe(400);
    expect(
      (await visitorIdentityResponse(claim({ visitorId: 'a1b2c3d4e5f6' }, { origin: 'https://evil.example' }))).status
    ).toBe(403);
    delete process.env.VISITOR_COOKIE_SECRET;
    expect((await visitorIdentityResponse(claim({ visitorId: 'a1b2c3d4e5f6' }))).status).toBe(503);
  });
});
