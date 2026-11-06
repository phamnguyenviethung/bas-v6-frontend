import { useEffect } from 'react';
import { useMutation } from '@tanstack/react-query';
import { dashboardErrorMessage } from '@/shared/services/error-message';
import { requestAiHighlight } from '../services/highlight.service';
import type { AiHighlightModel } from '../types';

export function useAiHighlight(id: string | undefined): AiHighlightModel {
  const mutation = useMutation({ mutationFn: requestAiHighlight });
  const { reset } = mutation;
  useEffect(() => reset(), [id, reset]);
  return {
    result: mutation.data,
    pending: mutation.isPending,
    error: mutation.isError ? dashboardErrorMessage(mutation.error) : undefined,
    run: () => {
      if (id && !mutation.isPending) mutation.mutate(id);
    },
    clear: reset
  };
}
