import { expect, test } from 'bun:test';
import { QueryClient } from '@tanstack/react-query';
import type { Confession, ConfessionPage } from '../../types';
import { cacheSubmittedConfession, mineQueryKey, mineQueryOptions, removeMineConfession } from '../mine-query';

test('mine query stays disabled until the visitor session is ready', () => {
  expect(mineQueryOptions(false).enabled).toBe(false);
  expect(mineQueryOptions(true).enabled).toBe(true);
  expect(mineQueryOptions(true).queryKey).toEqual(mineQueryKey);
});

test('a successful submission updates the mine cache and preserves pagination', () => {
  const client = new QueryClient();
  const posted = { id: 'new', content: 'new content from the server' } as Confession;
  const laterPage = { items: [{ id: 'older' }], nextCursor: null } as ConfessionPage;
  const initial = {
    pages: [{ items: [{ id: 'new' }, { id: 'first' }], nextCursor: 'cursor' }, laterPage],
    pageParams: [undefined, 'cursor']
  };
  client.setQueryData(mineQueryKey, initial);
  cacheSubmittedConfession(client, posted);
  const changed = client.getQueryData<typeof initial>(mineQueryKey)!;
  expect(changed.pages[0].items.map((item) => item.id)).toEqual(['new', 'first']);
  expect(changed.pages[0].items[0]).toEqual(posted);
  expect(changed.pages[1]).toEqual(laterPage);
  expect(changed.pageParams).toEqual([undefined, 'cursor']);
  expect(client.getQueryState(mineQueryKey)?.isInvalidated).toBe(true);
  client.clear();
});

test('hiding a confession removes it from every loaded page and keeps pagination', () => {
  const client = new QueryClient();
  const initial = {
    pages: [
      { items: [{ id: 'a' }, { id: 'hidden' }], nextCursor: 'cursor' },
      { items: [{ id: 'b' }], nextCursor: null }
    ],
    pageParams: [undefined, 'cursor']
  };
  client.setQueryData(mineQueryKey, initial);
  removeMineConfession(client, 'hidden');
  const changed = client.getQueryData<typeof initial>(mineQueryKey)!;
  expect(changed.pages.map((page) => page.items.map((item) => item.id))).toEqual([['a'], ['b']]);
  expect(changed.pages[0].nextCursor).toBe('cursor');
  expect(changed.pageParams).toEqual([undefined, 'cursor']);
  expect(client.getQueryState(mineQueryKey)?.isInvalidated).toBe(true);
  client.clear();
});
