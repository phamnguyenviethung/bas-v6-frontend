import { expect, test } from 'bun:test';
import { applyReaction, toggleReaction } from '../reaction.service';
import { REACTION_CODES, reactionTotal, topReactions } from '../../reactions';
import type { ReactionSummary } from '../../reactions';

const summary = (counts: Partial<ReactionSummary['counts']>, mine: ReactionSummary['mine']): ReactionSummary => ({
  counts: { like: 0, love: 0, haha: 0, wow: 0, sad: 0, angry: 0, ...counts },
  mine
});

test('clicking my current emote clears it, any other emote selects it', () => {
  expect(toggleReaction(summary({ like: 1 }, 'like'), 'like')).toBeNull();
  expect(toggleReaction(summary({ like: 1 }, 'like'), 'sad')).toBe('sad');
  expect(toggleReaction(summary({}, null), 'wow')).toBe('wow');
});

test('switching emote moves my single vote without touching other totals', () => {
  const before = summary({ like: 2, love: 1 }, 'like');
  const after = applyReaction(before, 'love');
  expect(after).toEqual(summary({ like: 1, love: 2 }, 'love'));
  expect(before.counts.like).toBe(2);
});

test('adding and clearing a reaction adjusts totals and never goes negative', () => {
  expect(applyReaction(summary({}, null), 'haha')).toEqual(summary({ haha: 1 }, 'haha'));
  expect(applyReaction(summary({ haha: 1 }, 'haha'), null)).toEqual(summary({}, null));
  expect(applyReaction(summary({}, 'sad'), null).counts.sad).toBe(0);
  expect(reactionTotal(summary({ like: 2, angry: 3 }, null))).toBe(5);
});

test('the client knows every system emote the API accepts', () => {
  expect([...REACTION_CODES]).toEqual(['like', 'love', 'haha', 'wow', 'sad', 'angry']);
});

test('the summary stack shows only used emotes, most popular first, at most three', () => {
  expect(topReactions(summary({}, null))).toEqual([]);
  expect(topReactions(summary({ sad: 1, like: 5, wow: 3, angry: 2 }, null))).toEqual(['like', 'wow', 'angry']);
  expect(topReactions(summary({ sad: 1, like: 5 }, null), 1)).toEqual(['like']);
});
