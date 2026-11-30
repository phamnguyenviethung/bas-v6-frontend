import { expect, test } from 'bun:test';
import { applyReaction, toggleReaction } from '../reaction.service';
import { REACTION_CODES, reactionTotal, topReactions } from '../../reactions';
import type { ReactionSummary } from '../../reactions';

const summary = (counts: Partial<ReactionSummary['counts']>, mine: ReactionSummary['mine']): ReactionSummary => ({
  counts: { red_flag: 0, green_flag: 0, yellow_flag: 0, love: 0, angry: 0, ...counts },
  mine
});

test('clicking my current emote clears it, any other emote selects it', () => {
  expect(toggleReaction(summary({ red_flag: 1 }, 'red_flag'), 'red_flag')).toBeNull();
  expect(toggleReaction(summary({ red_flag: 1 }, 'red_flag'), 'love')).toBe('love');
  expect(toggleReaction(summary({}, null), 'green_flag')).toBe('green_flag');
});

test('switching emote moves my single vote without touching other totals', () => {
  const before = summary({ red_flag: 2, love: 1 }, 'red_flag');
  const after = applyReaction(before, 'love');
  expect(after).toEqual(summary({ red_flag: 1, love: 2 }, 'love'));
  expect(before.counts.red_flag).toBe(2);
});

test('adding and clearing a reaction adjusts totals and never goes negative', () => {
  expect(applyReaction(summary({}, null), 'green_flag')).toEqual(summary({ green_flag: 1 }, 'green_flag'));
  expect(applyReaction(summary({ green_flag: 1 }, 'green_flag'), null)).toEqual(summary({}, null));
  expect(applyReaction(summary({}, 'angry'), null).counts.angry).toBe(0);
  expect(reactionTotal(summary({ red_flag: 2, angry: 3 }, null))).toBe(5);
});

test('the client knows every system emote the API accepts', () => {
  expect([...REACTION_CODES]).toEqual(['red_flag', 'green_flag', 'yellow_flag', 'love', 'angry']);
});

test('the summary stack shows only used emotes, most popular first', () => {
  expect(topReactions(summary({}, null))).toEqual([]);
  expect(topReactions(summary({ red_flag: 1, love: 5, angry: 3, yellow_flag: 2 }, null))).toEqual([
    'love',
    'angry',
    'yellow_flag',
    'red_flag'
  ]);
  expect(topReactions(summary({ red_flag: 1, love: 5 }, null), 1)).toEqual(['love']);
});
