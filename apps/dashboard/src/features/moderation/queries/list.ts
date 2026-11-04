import { infiniteQueryOptions } from '@tanstack/react-query';
import { loadModeration } from '../services/moderation.service';
import type { StatusFilter } from '../types';
import { moderationKey } from './keys';

export function moderationListOptions(userId: string, status: StatusFilter, search: string) {
  return infiniteQueryOptions({
    queryKey: [...moderationKey(userId), 'list', status, search],
    queryFn: ({ pageParam, signal }) => loadModeration(status, search, pageParam, signal),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (page) => page.nextCursor ?? undefined
  });
}
