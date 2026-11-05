import { queryOptions } from '@tanstack/react-query';
import { loadProfileAnalytics } from '../services/profile.service';
import type { ProfilePeriod } from '../types';
export const profileAnalyticsOptions = (userId: string, days: ProfilePeriod) =>
  queryOptions({
    queryKey: ['moderation', userId, 'analytics', days],
    queryFn: ({ signal }) => loadProfileAnalytics(days, signal),
    staleTime: 30_000,
    refetchInterval: 60_000
  });
