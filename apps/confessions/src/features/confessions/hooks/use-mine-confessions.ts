import { useInfiniteQuery } from '@tanstack/react-query';
import { mineQueryOptions } from '../queries/mine-query';
import { apiErrorMessage } from '../services/api-error.service';
import { useVisitorIdentity } from './use-visitor-identity';

export function useMineConfessions() {
  const identity = useVisitorIdentity();
  const query = useInfiniteQuery(mineQueryOptions(identity.status === 'ready'));
  const items = query.data?.pages.flatMap((page) => page.items) ?? [];
  const ready = identity.status === 'ready';
  const loading = identity.status !== 'error' && (!ready || query.isPending);

  return {
    identity,
    items,
    loading,
    errorMessage: ready && query.isError ? apiErrorMessage(query.error) : undefined,
    empty: !loading && !query.isError && ready && items.length === 0,
    hasNextPage: query.hasNextPage,
    isFetchingNextPage: query.isFetchingNextPage,
    showEnd: items.length > 0 && !query.hasNextPage && !query.isFetching,
    retry: () => {
      void query.refetch();
    },
    loadMore: () => {
      void query.fetchNextPage();
    }
  };
}
