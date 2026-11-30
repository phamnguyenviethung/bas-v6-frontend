import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { dashboardErrorMessage } from '@/shared/services/error-message';
import { moderationKey } from '../queries/keys';
import { loadAnalytics } from '../services/analytics.service';
import { analyticsPeriodOptions, type AnalyticsPeriod } from '../analytics';
export function useModerationAnalytics(userId: string) {
  const [days, setDays] = useState<AnalyticsPeriod>(7);
  const client = useQueryClient();
  const query = useQuery({
    queryKey: [...moderationKey(userId), 'analytics', days],
    queryFn: ({ signal }) => loadAnalytics(days, signal),
    staleTime: 30_000,
    refetchInterval: 60_000
  });
  return {
    days,
    setDays: (value: string) => {
      if (analyticsPeriodOptions.some((option) => option.value === value)) setDays(Number(value) as AnalyticsPeriod);
    },
    data: query.data,
    loading: query.isPending,
    refreshing: query.isFetching,
    error: query.isError ? dashboardErrorMessage(query.error) : undefined,
    refresh: () => {
      void client.invalidateQueries({ queryKey: moderationKey(userId) });
    }
  };
}
