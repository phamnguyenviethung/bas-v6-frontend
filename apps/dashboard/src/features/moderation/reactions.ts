import type { ModerationConfession } from './types';

export type ReactionSummary = ModerationConfession['reactions'];
export type ReactionCode = keyof ReactionSummary['counts'];

export const REACTION_CODES = [
  'red_flag',
  'green_flag',
  'yellow_flag',
  'love',
  'angry'
] as const satisfies readonly ReactionCode[];

export const reactionLabels: Record<ReactionCode, string> = {
  red_flag: 'Cờ đỏ',
  green_flag: 'Cờ xanh lá',
  yellow_flag: 'Cờ vàng',
  love: 'Yêu thích',
  angry: 'Phẫn nộ'
};

export const reactionTotal = (summary: ReactionSummary) =>
  Object.values(summary.counts).reduce((sum, count) => sum + count, 0);
