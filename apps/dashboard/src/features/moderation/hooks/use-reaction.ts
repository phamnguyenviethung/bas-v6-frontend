import { useMutation, useQueryClient } from '@tanstack/react-query';
import { dashboardErrorMessage } from '@/shared/services/error-message';
import { moderationKey } from '../queries/keys';
import { patchCachedReactions } from '../queries/reactions';
import type { ReactionCode, ReactionSummary } from '../reactions';
import { applyReaction, saveReaction, toggleReaction } from '../services/reaction.service';

export function useReaction(userId: string) {
  const client = useQueryClient();
  const prefix = moderationKey(userId);
  const mutation = useMutation({
    mutationFn: saveReaction,
    onMutate: async ({ id, reaction }) => {
      await client.cancelQueries({ queryKey: prefix });
      const snapshot = client.getQueriesData({ queryKey: prefix });
      patchCachedReactions(client, prefix, id, (summary) => applyReaction(summary, reaction));
      return { snapshot };
    },
    onError: (_error, _input, context) => {
      for (const [key, data] of context?.snapshot ?? []) client.setQueryData(key, data);
    },
    onSuccess: (summary, { id }) => patchCachedReactions(client, prefix, id, () => summary)
  });
  return {
    pending: mutation.isPending,
    error: mutation.isError ? dashboardErrorMessage(mutation.error) : undefined,
    react: (id: string, summary: ReactionSummary, code: ReactionCode) =>
      mutation.mutate({ id, reaction: toggleReaction(summary, code) })
  };
}
