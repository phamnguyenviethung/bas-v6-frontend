import { useWorkspaceAccess } from '@/shared/providers/workspace-access';
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { dashboardErrorMessage } from '@/shared/services/error-message';
import { aiHighlightKey } from '../queries/keys';
import { highlightUpdatedLabel, latestHighlight, requestAiHighlight } from '../services/highlight.service';
import type { AiHighlightModel, AiHighlightResult } from '../types';

export function useAiHighlight(id: string | undefined, saved?: AiHighlightResult | null): AiHighlightModel {
  const { user, canManageCfs } = useWorkspaceAccess();
  const [hidden, setHidden] = useState(false);
  const query = useQuery({
    queryKey: [...aiHighlightKey(id ?? ''), user.id],
    queryFn: () => requestAiHighlight(id as string),
    enabled: false,
    staleTime: Infinity,
    retry: false
  });
  const result = latestHighlight(saved, query.data);
  return {
    canRun: canManageCfs,
    result,
    visible: Boolean(result) && !hidden,
    updatedLabel: result ? highlightUpdatedLabel(result) : undefined,
    pending: query.isFetching,
    error: query.isError ? dashboardErrorMessage(query.error) : undefined,
    run: () => {
      if (!canManageCfs || !id || query.isFetching) return;
      setHidden(false);
      void query.refetch();
    },
    toggle: () => setHidden((value) => !value)
  };
}
