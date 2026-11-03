import { infiniteQueryOptions } from '@tanstack/react-query';
import { getApiConfessionsMine } from '@bas/api/confessions';

export const mineQueryKey = (visitorId: string) => ['confessions', 'mine', visitorId] as const;
export function mineQueryOptions(visitorId: string) {
  return infiniteQueryOptions({
    queryKey: mineQueryKey(visitorId),
    queryFn: ({ pageParam, signal }) => getApiConfessionsMine({ visitorId, cursor: pageParam, limit: 10 }, signal),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (page) => page.nextCursor ?? undefined,
    enabled: Boolean(visitorId),
    staleTime: 30_000,
    retry: 1
  });
}
