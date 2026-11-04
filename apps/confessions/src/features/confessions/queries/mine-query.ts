import { infiniteQueryOptions, type InfiniteData, type QueryClient } from '@tanstack/react-query';
import type { Confession, ConfessionPage } from '../types';
import { loadMine } from '../services/confessions.service';

export const mineQueryKey = (visitorId: string) => ['confessions', 'mine', visitorId] as const;
export function mineQueryOptions(visitorId: string) {
  return infiniteQueryOptions({
    queryKey: mineQueryKey(visitorId),
    queryFn: ({ pageParam, signal }) => loadMine(visitorId, pageParam, signal),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (page) => page.nextCursor ?? undefined,
    enabled: Boolean(visitorId),
    staleTime: 30_000,
    retry: 1
  });
}

export function cacheSubmittedConfession(client: QueryClient, visitorId: string, confession: Confession) {
  client.setQueriesData<InfiniteData<ConfessionPage>>({ queryKey: mineQueryKey(visitorId) }, (old) => {
    if (!old?.pages.length) return old;
    return {
      ...old,
      pages: old.pages.map((page, index) =>
        index === 0 ? { ...page, items: [confession, ...page.items.filter((item) => item.id !== confession.id)] } : page
      )
    };
  });
  void client.invalidateQueries({ queryKey: mineQueryKey(visitorId) });
}
