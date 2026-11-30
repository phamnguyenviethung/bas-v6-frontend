import { expect, test } from 'bun:test';
import { analyticsDay, analyticsTimestamp, analyticsPeriodOptions, analyticsPeriodLabel } from '../../analytics';

test('analytics supports the four user-facing time ranges', () => {
  expect(analyticsPeriodOptions.map((option) => option.value)).toEqual(['1', '7', '15', '30']);
  expect(analyticsPeriodLabel(1)).toBe('24 giờ qua');
  expect(analyticsPeriodLabel(15)).toBe('15 ngày gần nhất');
});
test('hourly chart ticks show Vietnam time and tooltips distinguish the date', () => {
  expect(analyticsDay('2026-11-03T05:00:00Z')).toBe('12:00');
  expect(analyticsDay('2026-11-04T05:00:00+07:00')).toBe('05:00');
  expect(analyticsTimestamp('2026-11-03T05:00:00Z')).toContain('12:00');
  expect(analyticsTimestamp('2026-11-03T05:00:00Z')).not.toBe(analyticsTimestamp('2026-11-04T05:00:00Z'));
  expect(analyticsTimestamp('2026-11-03')).toBe('03/11/2026');
  expect(analyticsTimestamp('2026-11-03T05:00:00Z')).toBe('03/11/2026 12:00');
});
