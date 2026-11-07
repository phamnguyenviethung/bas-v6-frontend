import { putApiAdminConfessionsByIdReaction } from '@bas/api/dashboard';
import type { ReactionCode, ReactionSummary } from '../reactions';

export const saveReaction = (input: { id: string; reaction: ReactionCode | null }) =>
  putApiAdminConfessionsByIdReaction(encodeURIComponent(input.id), { reaction: input.reaction });

export const toggleReaction = (summary: ReactionSummary, code: ReactionCode): ReactionCode | null =>
  summary.mine === code ? null : code;

export function applyReaction(summary: ReactionSummary, next: ReactionCode | null): ReactionSummary {
  const counts = { ...summary.counts };
  if (summary.mine) counts[summary.mine] = Math.max(0, counts[summary.mine] - 1);
  if (next) counts[next] += 1;
  return { counts, mine: next };
}

export const reactionTotal = (summary: ReactionSummary) =>
  Object.values(summary.counts).reduce((sum, count) => sum + count, 0);
