import { afterEach, beforeEach, expect, mock, test } from 'bun:test';
mock.module('@tanstack/react-start/server-only', () => ({}));
const { faqsResponse, readUpstreamFaqs } = await import('../../faqs-server');
const originalFetch = globalThis.fetch,
  originalBackend = process.env.BACKEND_API_URL;
const item = {
  id: 'faq-1',
  question: 'Xin chào?',
  answer: { type: 'doc', content: [{ type: 'paragraph', content: [{ type: 'text', text: 'BAS' }] }] }
};
beforeEach(() => {
  process.env.BACKEND_API_URL = 'https://private.example.test';
});
afterEach(() => {
  globalThis.fetch = originalFetch;
  if (originalBackend === undefined) delete process.env.BACKEND_API_URL;
  else process.env.BACKEND_API_URL = originalBackend;
});
test('BFF uses a fixed upstream, strips metadata and does not forward credentials', async () => {
  let seen: RequestInit | undefined;
  globalThis.fetch = mock(async (url: unknown, options?: RequestInit) => {
    expect(String(url)).toBe('https://private.example.test/api/faqs');
    seen = options;
    return Response.json({ items: [{ ...item, updatedBy: 'private-actor' }], revision: 3 });
  }) as unknown as typeof fetch;
  const response = await faqsResponse(
    new Request('https://public.test/api/faqs?url=evil', {
      headers: { cookie: 'secret', authorization: 'Bearer secret' }
    })
  );
  expect(response.headers.get('cache-control')).toBe('no-store');
  expect(await response.json()).toEqual({ items: [item] });
  expect(seen?.headers).toEqual({ Accept: 'application/json' });
  expect(seen?.cache).toBe('no-store');
  expect(seen?.redirect).toBe('error');
});
test('empty public list stays empty; outages and invalid documents never restore old FAQs', async () => {
  globalThis.fetch = mock(async () => Response.json({ items: [] })) as unknown as typeof fetch;
  expect(await readUpstreamFaqs()).toEqual({ items: [] });
  for (const result of [
    Response.json({}, { status: 500 }),
    Response.json({ items: [{ ...item, answer: '<script>bad</script>' }] }),
    Response.json({ items: [item, item] })
  ]) {
    globalThis.fetch = mock(async () => result) as unknown as typeof fetch;
    const response = await faqsResponse(new Request('https://public.test/api/faqs'));
    expect(response.status).toBe(503);
    expect(await response.text()).not.toContain('private.example.test');
  }
});
test('missing or non-HTTP configuration does not fetch', async () => {
  const call = mock(async () => Response.json({}));
  globalThis.fetch = call as unknown as typeof fetch;
  for (const value of ['', 'file:///private']) {
    process.env.BACKEND_API_URL = value;
    await expect(readUpstreamFaqs()).rejects.toThrow();
  }
  expect(call).not.toHaveBeenCalled();
});
