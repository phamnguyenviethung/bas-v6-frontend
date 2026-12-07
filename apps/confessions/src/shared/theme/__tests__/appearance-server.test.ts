import { afterEach, beforeEach, expect, mock, test } from 'bun:test';
mock.module('@tanstack/react-start/server-only', () => ({}));
const { appearanceResponse, readUpstreamAppearance } = await import('../appearance-server');
const fetchOriginal = globalThis.fetch;
const backendOriginal = process.env.BACKEND_API_URL;
beforeEach(() => {
  process.env.BACKEND_API_URL = 'https://private.example.test';
});
afterEach(() => {
  globalThis.fetch = fetchOriginal;
  if (backendOriginal === undefined) delete process.env.BACKEND_API_URL;
  else process.env.BACKEND_API_URL = backendOriginal;
});
test('BFF exposes only validated public configuration, without browser credentials', async () => {
  let seen: RequestInit | undefined;
  globalThis.fetch = mock(async (url: unknown, options?: RequestInit) => {
    expect(String(url)).toBe('https://private.example.test/api/site-appearance');
    seen = options;
    return Response.json({
      themeId: 'xmas',
      decorEnabled: true,
      effectsEnabled: true,
      source: 'schedule',
      label: 'internal note',
      activeUntil: '2026-12-26T00:00:00.000Z',
      updatedBy: 'private-actor'
    });
  }) as unknown as typeof fetch;
  const response = await appearanceResponse();
  expect(response.headers.get('cache-control')).toBe('no-store');
  expect(await response.json()).toEqual({
    themeId: 'xmas',
    decorEnabled: true,
    effectsEnabled: true,
    activeUntil: '2026-12-26T00:00:00.000Z'
  });
  expect(seen?.redirect).toBe('error');
  expect(seen?.cache).toBe('no-store');
  expect(seen?.headers).toEqual({ Accept: 'application/json' });
  expect(seen?.signal).toBeDefined();
});
test('upstream outage and malformed payloads become a generic retryable response', async () => {
  for (const result of [
    Response.json({ secret: 'private.example.test' }, { status: 500 }),
    Response.json({ themeId: 'bad' })
  ]) {
    globalThis.fetch = mock(async () => result) as unknown as typeof fetch;
    const response = await appearanceResponse();
    expect(response.status).toBe(503);
    expect(await response.text()).not.toContain('private.example.test');
  }
  globalThis.fetch = mock(async () => {
    throw new Error('private connection detail');
  }) as unknown as typeof fetch;
  expect((await appearanceResponse()).status).toBe(503);
});
test('missing configuration and non-HTTP upstreams fail before fetching', async () => {
  const call = mock(async () => Response.json({}));
  globalThis.fetch = call as unknown as typeof fetch;
  for (const value of ['', 'file:///private']) {
    process.env.BACKEND_API_URL = value;
    await expect(readUpstreamAppearance()).rejects.toThrow();
  }
  expect(call).not.toHaveBeenCalled();
});
