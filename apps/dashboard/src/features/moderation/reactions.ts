import type { ModerationConfession } from './types';

export type ReactionSummary = ModerationConfession['reactions'];
export type ReactionCode = keyof ReactionSummary['counts'];

export const REACTION_CODES = [
  'like',
  'love',
  'haha',
  'wow',
  'sad',
  'angry'
] as const satisfies readonly ReactionCode[];

export const reactionLabels: Record<ReactionCode, string> = {
  like: 'Thích',
  love: 'Yêu thích',
  haha: 'Haha',
  wow: 'Wow',
  sad: 'Buồn',
  angry: 'Phẫn nộ'
};

export const reactionTotal = (summary: ReactionSummary) =>
  Object.values(summary.counts).reduce((sum, count) => sum + count, 0);
