import { expect, mock, test } from 'bun:test';

let fail = true;
let loads = 0;
mock.module('@fingerprintjs/fingerprintjs', () => ({
  load: async () => {
    loads++;
    return {
      get: async () => {
        if (fail) throw new Error('blocked');
        return { visitorId: 'browser-identity' };
      }
    };
  }
}));

test('fingerprint failures retry without silently changing identity, and successful identification is shared', async () => {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'window');
  const originalFetch = globalThis.fetch;
  Object.defineProperty(globalThis, 'window', { configurable: true, value: {} });
  try {
    const { ensureVisitorSession, identifyVisitor } = await import('../visitor-identity.service');
    const first = identifyVisitor();
    expect(identifyVisitor()).toBe(first);
    await expect(first).rejects.toThrow('blocked');
    fail = false;
    const retry = identifyVisitor();
    await expect(retry).resolves.toBe('browser-identity');
    expect(identifyVisitor()).toBe(retry);
    expect(loads).toBe(2);
    Reflect.deleteProperty(globalThis, 'window');
    await expect(identifyVisitor()).rejects.toThrow('Có lỗi xảy ra.');

    Object.defineProperty(globalThis, 'window', { configurable: true, value: {} });
    const calls: Array<{ url: string; method: string }> = [];
    let checkStatus = 503;
    let claimStatus = 400;
    globalThis.fetch = mock(async (input: string | URL | Request, init?: RequestInit) => {
      const url = String(input);
      const method = init?.method ?? 'GET';
      calls.push({ url, method });
      if (method === 'GET') {
        return checkStatus === 200 ? Response.json({ ready: false }) : new Response(null, { status: checkStatus });
      }
      return new Response(null, { status: claimStatus });
    }) as typeof fetch;

    await expect(ensureVisitorSession()).rejects.toThrow('Có lỗi xảy ra.');
    checkStatus = 200;
    await expect(ensureVisitorSession()).rejects.toThrow('Có lỗi xảy ra.');
    claimStatus = 204;
    await expect(ensureVisitorSession()).resolves.toBe(true);
    expect(calls).toEqual([
      { url: '/api/confessions/bas', method: 'GET' },
      { url: '/api/confessions/bas', method: 'GET' },
      { url: '/api/confessions/bas', method: 'POST' },
      { url: '/api/confessions/bas', method: 'GET' },
      { url: '/api/confessions/bas', method: 'POST' }
    ]);
  } finally {
    globalThis.fetch = originalFetch;
    if (original) Object.defineProperty(globalThis, 'window', original);
    else Reflect.deleteProperty(globalThis, 'window');
  }
});
