import { expect, test } from 'bun:test';
import { MAX_VISIBLE_CATEGORIES, summarizePendingInsights } from '../pending-insights.service';

const base = {
  total: 10,
  overdue: 4,
  withMedia: 2,
  uncategorized: 0,
  oldestAt: '2026-11-03T17:05:00Z',
  categories: []
};

test('an empty queue has no insight section', () => {
  expect(summarizePendingInsights({ ...base, total: 0 })).toBeUndefined();
});

test('stats use Vietnam dd/mm/yyyy dates and flag overdue posts', () => {
  const view = summarizePendingInsights(base)!;
  expect(view.stats.map((stat) => stat.value)).toEqual(['10', '4', '2', '04/11/2026']);
  expect(view.stats[1]!.warn).toBe(true);
  expect(summarizePendingInsights({ ...base, overdue: 0, oldestAt: null })!.stats.at(-1)!.value).toBe('—');
  expect(summarizePendingInsights({ ...base, overdue: 0 })!.stats[1]!.warn).toBe(false);
});

test('categories are sorted by count, uncategorized is included, and shares never exceed the total', () => {
  const view = summarizePendingInsights({
    ...base,
    uncategorized: 3,
    categories: [
      { id: 'a', name: 'Học tập', isActive: true, count: 2 },
      { id: 'b', name: 'Tình cảm', isActive: false, count: 9 },
      { id: 'c', name: 'Khác', isActive: true, count: 14 }
    ]
  })!;
  expect(view.chips.map((chip) => chip.name)).toEqual([
    'Khác',
    'Tình cảm (ngừng hoạt động)',
    'Chưa phân loại',
    'Học tập'
  ]);
  expect(view.chips.every((chip) => chip.share <= 1)).toBe(true);
  expect(view.chips.find((chip) => chip.id === 'uncategorized')!.muted).toBe(true);
});

test('long category lists collapse into a counter', () => {
  const categories = Array.from({ length: MAX_VISIBLE_CATEGORIES + 3 }, (_, index) => ({
    id: String(index),
    name: `Mục ${index}`,
    isActive: true,
    count: 1
  }));
  const view = summarizePendingInsights({ ...base, categories })!;
  expect(view.chips).toHaveLength(MAX_VISIBLE_CATEGORIES);
  expect(view.hiddenCount).toBe(3);
});
