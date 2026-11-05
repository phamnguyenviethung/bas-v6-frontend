import { infiniteQueryOptions } from '@tanstack/react-query';
import { loadModeration } from '../services/moderation.service';
import type { StatusFilter } from '../types';
import { moderationKey } from './keys';

import { classificationPending } from '../services/classification.service';

export function moderationListOptions(userId: string, status: StatusFilter, search: string) {
  return infiniteQueryOptions({
    queryKey: [...moderationKey(userId), 'list', status, search],
    queryFn: ({ pageParam, signal }) => loadModeration(status, search, pageParam, signal),
    refetchInterval: (query) =>
      query.state.data?.pages.some((page) => page.items.some(classificationPending)) ? 5000 : false,
    refetchIntervalInBackground: false,
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (page) => page.nextCursor ?? undefined
  });
}
