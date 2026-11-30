import { useMutation, useQueryClient } from '@tanstack/react-query';
import { dashboardErrorMessage } from '@/shared/services/error-message';
import { moderationKey } from '../queries/keys';
import { patchCachedReactions } from '../queries/reactions';
import type { ReactionCode, ReactionSummary } from '../reactions';
import { applyReaction, saveReaction, toggleReaction } from '../services/reaction.service';

const MUTATION_KEY = ['moderation', 'reaction'] as const;

export function useReaction(userId: string) {
  const client = useQueryClient();
  const prefix = moderationKey(userId);
  const lastInFlight = () => client.isMutating({ mutationKey: MUTATION_KEY }) <= 1;
  const mutation = useMutation({
    mutationKey: MUTATION_KEY,
    scope: { id: 'moderation-reaction' },
    mutationFn: saveReaction,
    onMutate: async ({ id, reaction }) => {
      await client.cancelQueries({ queryKey: prefix });
      patchCachedReactions(client, prefix, id, (summary) => applyReaction(summary, reaction));
    },
    onSuccess: (summary, { id }) => {
      if (lastInFlight()) patchCachedReactions(client, prefix, id, () => summary);
    },
    onError: () => client.invalidateQueries({ queryKey: prefix })
  });
  return {
    pending: mutation.isPending,
    error: mutation.isError ? dashboardErrorMessage(mutation.error) : undefined,
    errorId: mutation.isError ? mutation.variables.id : undefined,
    react: (id: string, summary: ReactionSummary, code: ReactionCode) =>
      mutation.mutate({ id, reaction: toggleReaction(summary, code) })
  };
}
