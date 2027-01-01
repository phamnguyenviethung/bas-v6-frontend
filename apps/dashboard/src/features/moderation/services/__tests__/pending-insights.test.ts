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

const summary = {
  total: 120,
  pending: 10,
  published: 92,
  hidden: 3,
  rejected: 15
};

test('an empty queue still renders the statistics section without pending category chips', () => {
  const view = summarizePendingInsights({ ...base, total: 0, overdue: 0, withMedia: 0, oldestAt: null }, summary);
  expect(view.stats.map((stat) => stat.value)).toEqual(['0', '0', '92', '15']);
  expect(view.stats[0]!.detail).toBe('Hàng chờ trống');
  expect(view.stats[1]!.detail).toBe('Không có bài tồn');
  expect(view.chips).toEqual([]);
  expect(view.hiddenCount).toBe(0);
});

test('stats use Vietnam dd/mm/yyyy dates, include summary totals, and flag overdue posts', () => {
  const view = summarizePendingInsights(base, summary);
  expect(view.stats.map((stat) => stat.value)).toEqual(['10', '4', '92', '15']);
  expect(view.stats[0]!.detail).toBe('2 có ảnh/video');
  expect(view.stats[1]!.warn).toBe(true);
  expect(view.stats[1]!.detail).toBe('Cũ nhất 04/11/2026');
  expect(view.stats[2]!.detail).toBe('Tổng 120 bài');
  expect(view.stats[3]!.detail).toBe('3 đã ẩn');
  expect(summarizePendingInsights({ ...base, overdue: 0, oldestAt: null }).stats[1]!.warn).toBe(false);
  expect(summarizePendingInsights({ ...base, overdue: 0, oldestAt: null }).stats[2]!.value).toBe('—');
});

test('categories are sorted by count, uncategorized is included, and shares never exceed the total', () => {
  const view = summarizePendingInsights({
    ...base,
    uncategorized: 3,
    categories: [
      { id: 'a', name: 'Học tập', isActive: true, icon: 'school', color: '#4f46e5', style: 'soft', count: 2 },
      { id: 'b', name: 'Tình cảm', isActive: false, icon: 'heart', color: '#e11d48', style: 'gradient', count: 9 },
      { id: 'c', name: 'Khác', isActive: true, icon: null, color: null, style: null, count: 14 }
    ]
  });
  expect(view.chips.map((chip) => chip.name)).toEqual([
    'Khác',
    'Tình cảm (ngừng hoạt động)',
    'Chưa phân loại',
    'Học tập'
  ]);
  expect(view.chips.find((chip) => chip.id === 'a')).toMatchObject({
    icon: 'school',
    color: '#4f46e5',
    style: 'soft',
    isActive: true
  });
  expect(view.chips.every((chip) => chip.share <= 1)).toBe(true);
  expect(view.chips.find((chip) => chip.id === 'uncategorized')!.muted).toBe(true);
});

test('long category lists collapse into a counter', () => {
  const categories = Array.from({ length: MAX_VISIBLE_CATEGORIES + 3 }, (_, index) => ({
    id: String(index),
    name: `Mục ${index}`,
    isActive: true,
    icon: null,
    color: null,
    style: null,
    count: 1
  }));
  const view = summarizePendingInsights({ ...base, categories });
  expect(view.chips).toHaveLength(MAX_VISIBLE_CATEGORIES);
  expect(view.hiddenCount).toBe(3);
});
