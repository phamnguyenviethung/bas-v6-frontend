import { expect, test } from 'bun:test';
import { QueryClient } from '@tanstack/react-query';
import type { Confession, ConfessionPage } from '../../types';
import { cacheSubmittedConfession, mineQueryKey, mineQueryOptions } from '../mine-query';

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

test('a successful submission updates only its visitor and preserves pagination', () => {
  const client = new QueryClient();
  const posted = { id: 'new', content: 'new content from the server' } as Confession;
  const laterPage = { items: [{ id: 'older' }], nextCursor: null } as ConfessionPage;
  const initial = {
    pages: [{ items: [{ id: 'new' }, { id: 'first' }], nextCursor: 'cursor' }, laterPage],
    pageParams: [undefined, 'cursor']
  };
  client.setQueryData(mineQueryKey('visitor-a'), initial);
  client.setQueryData(mineQueryKey('visitor-b'), initial);
  cacheSubmittedConfession(client, 'visitor-a', posted);
  const changed = client.getQueryData<typeof initial>(mineQueryKey('visitor-a'))!;
  expect(changed.pages[0].items.map((item) => item.id)).toEqual(['new', 'first']);
  expect(changed.pages[0].items[0]).toEqual(posted);
  expect(changed.pages[1]).toEqual(laterPage);
  expect(changed.pageParams).toEqual([undefined, 'cursor']);
  expect(client.getQueryState(mineQueryKey('visitor-a'))?.isInvalidated).toBe(true);
  expect(client.getQueryData(mineQueryKey('visitor-b'))).toEqual(initial);
  expect(client.getQueryState(mineQueryKey('visitor-b'))?.isInvalidated).toBe(false);
  client.clear();
});
