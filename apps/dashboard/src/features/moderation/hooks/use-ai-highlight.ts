import { useQuery, useQueryClient } from '@tanstack/react-query';
import { dashboardErrorMessage } from '@/shared/services/error-message';
import { aiHighlightKey } from '../queries/keys';
import { requestAiHighlight } from '../services/highlight.service';
import type { AiHighlightModel } from '../types';

export function useAiHighlight(id: string | undefined): AiHighlightModel {
  const client = useQueryClient();
  const queryKey = aiHighlightKey(id ?? '');
  const query = useQuery({
    queryKey,
    queryFn: () => requestAiHighlight(id as string),
    enabled: false,
    staleTime: Infinity,
    retry: false
  });
  return {
    result: query.data,
    pending: query.isFetching,
    error: query.isError ? dashboardErrorMessage(query.error) : undefined,
    run: () => {
      if (id && !query.isFetching) void query.refetch();
    },
    clear: () => {
      void client.resetQueries({ queryKey });
    }
  };
}
