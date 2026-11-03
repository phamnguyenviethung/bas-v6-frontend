import { expect, mock, test } from 'bun:test';
import { QueryClient } from '@tanstack/react-query';
import { mineQueryOptions } from '../src/lib/mine-query';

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
  Object.defineProperty(globalThis, 'window', { configurable: true, value: {} });
  try {
    const { identifyVisitor } = await import('../src/lib/visitor-identity');
    const first = identifyVisitor();
    expect(identifyVisitor()).toBe(first);
    await expect(first).rejects.toThrow('blocked');
    fail = false;
    const retry = identifyVisitor();
    await expect(retry).resolves.toBe('browser-identity');
    expect(identifyVisitor()).toBe(retry);
    expect(loads).toBe(2);
    Reflect.deleteProperty(globalThis, 'window');
    await expect(identifyVisitor()).rejects.toThrow('during SSR');
  } finally {
    if (original) Object.defineProperty(globalThis, 'window', original);
    else Reflect.deleteProperty(globalThis, 'window');
  }
});

test('mine cache keys isolate visitors and stay disabled without a fingerprint', () => {
  const client = new QueryClient();
  const a = mineQueryOptions('visitor-a');
  const b = mineQueryOptions('visitor-b');
  client.setQueryData(a.queryKey, {
    pages: [{ items: [{ id: 'only-a' }], nextCursor: null }],
    pageParams: [undefined]
  });
  expect(client.getQueryData(b.queryKey)).toBeUndefined();
  expect(mineQueryOptions('').enabled).toBe(false);
  client.clear();
});
