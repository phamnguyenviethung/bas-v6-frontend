import { useQuery } from '@tanstack/react-query';
import { dashboardErrorMessage } from '@/shared/services/error-message';
import { moderationKey } from '../queries/keys';
import { loadPendingInsights, summarizePendingInsights } from '../services/pending-insights.service';
import type { ModerationSummary, PendingInsightsModel } from '../types';

export function usePendingInsights(userId: string, summary?: ModerationSummary): PendingInsightsModel {
  const query = useQuery({
    queryKey: [...moderationKey(userId), 'pending-insights'],
    queryFn: ({ signal }) => loadPendingInsights(signal),
    staleTime: 30_000,
    refetchInterval: 60_000
  });
  return {
    loading: query.isPending,
    error: query.isError ? dashboardErrorMessage(query.error) : undefined,
    view: query.data ? summarizePendingInsights(query.data, summary) : undefined
  };
}
