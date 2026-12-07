import { infiniteQueryOptions, type InfiniteData, type QueryClient } from '@tanstack/react-query';
import type { Confession, ConfessionPage } from '../types';
import { loadMine } from '../services/confessions.service';

export const mineQueryKey = ['confessions', 'mine'] as const;
export function mineQueryOptions(ready: boolean) {
  return infiniteQueryOptions({
    queryKey: mineQueryKey,
    queryFn: ({ pageParam, signal }) => loadMine(pageParam, signal),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (page) => page.nextCursor ?? undefined,
    enabled: ready,
    staleTime: 30_000,
    retry: 1
  });
}

export function cacheSubmittedConfession(client: QueryClient, confession: Confession) {
  client.setQueriesData<InfiniteData<ConfessionPage>>({ queryKey: mineQueryKey }, (old) => {
    if (!old?.pages.length) return old;
    return {
      ...old,
      pages: old.pages.map((page, index) =>
        index === 0 ? { ...page, items: [confession, ...page.items.filter((item) => item.id !== confession.id)] } : page
      )
    };
  });
  void client.invalidateQueries({ queryKey: mineQueryKey });
}

export function removeMineConfession(client: QueryClient, id: string) {
  client.setQueriesData<InfiniteData<ConfessionPage>>({ queryKey: mineQueryKey }, (old) => {
    if (!old?.pages.length) return old;
    return { ...old, pages: old.pages.map((page) => ({ ...page, items: page.items.filter((item) => item.id !== id) })) };
  });
  void client.invalidateQueries({ queryKey: mineQueryKey });
}
