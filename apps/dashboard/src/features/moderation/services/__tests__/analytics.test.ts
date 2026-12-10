import { expect, test } from 'bun:test';
import {
  analyticsCategoryBreakdown,
  analyticsDay,
  analyticsDaypartBreakdown,
  analyticsFormatPeakSummary,
  analyticsHourLabel,
  analyticsHourRange,
  analyticsPeakHours,
  analyticsPeriodLabel,
  analyticsPeriodOptions,
  analyticsTimestamp,
  type ModerationAnalytics
} from '../../analytics';

test('analytics supports the five user-facing time ranges including 90 days', () => {
  expect(analyticsPeriodOptions.map((option) => option.value)).toEqual(['1', '7', '15', '30', '90']);
  expect(analyticsPeriodLabel(1)).toBe('24 giờ qua');
  expect(analyticsPeriodLabel(15)).toBe('15 ngày gần nhất');
  expect(analyticsPeriodLabel(90)).toBe('90 ngày gần nhất');
});

test('hourly chart ticks show Vietnam time and tooltips distinguish the date', () => {
  expect(analyticsDay('2026-11-03T05:00:00Z')).toBe('12:00');
  expect(analyticsDay('2026-11-04T05:00:00+07:00')).toBe('05:00');
  expect(analyticsTimestamp('2026-11-03T05:00:00Z')).toContain('12:00');
  expect(analyticsTimestamp('2026-11-03T05:00:00Z')).not.toBe(analyticsTimestamp('2026-11-04T05:00:00Z'));
  expect(analyticsTimestamp('2026-11-03')).toBe('03/11/2026');
  expect(analyticsTimestamp('2026-11-03T05:00:00Z')).toBe('03/11/2026 12:00');
});

test('hourly peak and daypart helpers format labels, handle ties, and aggregate night hours', () => {
  expect(analyticsHourLabel(5)).toBe('05h');
  expect(analyticsHourRange(23)).toBe('23:00 – 00:00');
  const empty = Array.from({ length: 24 }, (_, hour) => ({ hour, count: 0 }));
  expect(analyticsPeakHours(empty)).toEqual({ maxCount: 0, hours: [], total: 0, share: 0 });
  expect(analyticsFormatPeakSummary([])).toBe('Chưa có');

  const hourly = Array.from({ length: 24 }, (_, hour) => ({
    hour,
    count: hour === 21 || hour === 22 ? 6 : hour === 0 ? 4 : hour === 9 ? 4 : 0
  }));
  const peak = analyticsPeakHours(hourly);
  expect(peak).toEqual({ maxCount: 6, hours: [21, 22], total: 20, share: 30 });
  expect(analyticsFormatPeakSummary(peak.hours)).toBe('21h & 22h');
  expect(analyticsFormatPeakSummary([20])).toBe('20:00 – 21:00');
  expect(analyticsFormatPeakSummary([19, 20, 21])).toBe('19h (+2 giờ)');

  const dayparts = analyticsDaypartBreakdown(hourly);
  expect(dayparts.reduce((sum, band) => sum + band.count, 0)).toBe(20);
  expect(dayparts).toEqual([
    { key: 'morning', label: 'Sáng', range: '06–11h', count: 4, share: 20, isPeak: false },
    { key: 'afternoon', label: 'Trưa–Chiều', range: '12–17h', count: 0, share: 0, isPeak: false },
    { key: 'evening', label: 'Tối', range: '18–22h', count: 12, share: 60, isPeak: true },
    { key: 'night', label: 'Đêm', range: '23–05h', count: 4, share: 20, isPeak: false }
  ]);
});

test('category breakdown switches between period and all-time scopes and computes shares safely', () => {
  const sample: ModerationAnalytics = {
    generatedAt: '2026-11-04T05:00:00Z',
    period: { days: 7, startDate: '2026-10-29', endDate: '2026-11-04' },
    snapshot: { total: 40, pending: 4, published: 30, hidden: 2, rejected: 4, overdue: 1 },
    totals: { submitted: 10, processed: 8, withMedia: 3 },
    personal: { processed: 5, published: 4, hidden: 0, rejected: 1 },
    pendingAge: [],
    daily: [],
    hourlySubmissions: [],
    categories: {
      periodUncategorized: 2,
      totalUncategorized: 5,
      items: [
        {
          id: 'love',
          name: 'Tình cảm',
          isActive: true,
          icon: 'heart',
          color: '#e11d48',
          style: 'gradient',
          periodCount: 5,
          totalCount: 15
        },
        {
          id: 'study',
          name: 'Học tập',
          isActive: true,
          icon: 'school',
          color: '#4f46e5',
          style: 'soft',
          periodCount: 3,
          totalCount: 12
        },
        { id: 'old', name: 'Lưu trữ cũ', isActive: false, icon: null, color: null, style: null, periodCount: 0, totalCount: 8 },
        { id: 'fresh', name: 'Chủ đề mới', isActive: true, icon: null, color: null, style: null, periodCount: 0, totalCount: 0 }
      ]
    }
  };

  const periodView = analyticsCategoryBreakdown(sample, 'period');
  expect(periodView.activeCount).toBe(3);
  expect(periodView.uncategorized).toBe(2);
  expect(periodView.uncategorizedShare).toBe(20);
  expect(periodView.items.map((item) => [item.id, item.count, item.share])).toEqual([
    ['love', 5, 50],
    ['study', 3, 30],
    ['fresh', 0, 0]
  ]);

  const allView = analyticsCategoryBreakdown(sample, 'all');
  expect(allView.uncategorized).toBe(5);
  expect(allView.uncategorizedShare).toBe(13);
  expect(allView.items.map((item) => [item.id, item.count])).toEqual([
    ['love', 15],
    ['study', 12],
    ['old', 8],
    ['fresh', 0]
  ]);
});
