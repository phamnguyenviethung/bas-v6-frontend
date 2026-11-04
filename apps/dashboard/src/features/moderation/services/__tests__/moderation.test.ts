import { expect, test } from 'bun:test';
import { groupConfessionsByDay, moderationMedia, moderationParams, parseStatusFilter } from '../moderation.service';
import type { ModerationConfession } from '../../types';
test('moderation filters retain opaque cursor and omit empty/all fields', () => {
  expect(moderationParams('all', '   ')).toEqual({
    status: undefined,
    search: undefined,
    cursor: undefined,
    limit: 20
  });
  expect(moderationParams('hidden', ' hello ', 'opaque+/=')).toEqual({
    status: 'hidden',
    search: 'hello',
    cursor: 'opaque+/=',
    limit: 20
  });
  expect(parseStatusFilter('published')).toBe('published');
  expect(parseStatusFilter('unknown')).toBe('all');
});
test('media previews preserve attachment order without mutating API data', () => {
  const media = [
    { id: 'b', url: 'https://example.test/b', type: 'video', bytes: 1024, position: 1 },
    { id: 'a', url: 'https://example.test/a', type: 'image', bytes: null, position: 0 }
  ];
  const items = moderationMedia({ media } as ModerationConfession);
  expect(items.map((item) => item.id)).toEqual(['a', 'b']);
  expect(items[0].sizeLabel).toBe('Chưa rõ dung lượng');
  expect(items[1].type).toBe('video');
  expect(media[0].id).toBe('b');
  expect(moderationMedia(undefined)).toEqual([]);
});

test('groups newest-first submissions by the local day across midnight in Vietnam', () => {
  const items = [
    { id: 'newest', createdAt: '2026-11-03T20:00:00Z' },
    { id: 'midnight', createdAt: '2026-11-03T17:00:00Z' },
    { id: 'previous', createdAt: '2026-11-03T16:59:59Z' }
  ] as ModerationConfession[];

  expect(groupConfessionsByDay(items)).toEqual([
    { day: '04/11/2026', items: items.slice(0, 2) },
    { day: '03/11/2026', items: items.slice(2) }
  ]);
});
