import type { GetApiAdminConfessionsAnalytics200 } from '@bas/api/dashboard';
import { formatDate, formatDateTime } from '@bas/utils';
export type ModerationAnalytics = GetApiAdminConfessionsAnalytics200;
export type AnalyticsPeriod = 1 | 7 | 15 | 30 | 90;
export type CategoryScope = 'period' | 'all';
export const analyticsPeriodOptions = [
  { value: '1', label: '24 giờ qua' },
  { value: '7', label: '7 ngày gần nhất' },
  { value: '15', label: '15 ngày gần nhất' },
  { value: '30', label: '30 ngày gần nhất' },
  { value: '90', label: '90 ngày gần nhất' }
] as const;
export function analyticsPeriodLabel(days: number) {
  return analyticsPeriodOptions.find((option) => Number(option.value) === days)?.label ?? '';
}
const shortDay = new Intl.DateTimeFormat('vi-VN', { day: '2-digit', month: '2-digit', timeZone: 'Asia/Ho_Chi_Minh' });
const shortHour = new Intl.DateTimeFormat('vi-VN', {
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
  timeZone: 'Asia/Ho_Chi_Minh'
});
export function analyticsDay(value: string) {
  return value.includes('T') ? shortHour.format(new Date(value)) : shortDay.format(new Date(`${value}T12:00:00+07:00`));
}
export function analyticsTimestamp(value: string) {
  return value.includes('T') ? formatDateTime(value) : formatDate(`${value}T12:00:00+07:00`);
}
export const analyticsNumber = (value: number) => value.toLocaleString('vi-VN');
export const analyticsHourLabel = (hour: number) => `${String(hour).padStart(2, '0')}h`;
export const analyticsHourRange = (hour: number) =>
  `${String(hour).padStart(2, '0')}:00 – ${String((hour + 1) % 24).padStart(2, '0')}:00`;

export function analyticsPeakHours(hourly: ModerationAnalytics['hourlySubmissions']) {
  const total = hourly.reduce((sum, item) => sum + item.count, 0);
  const maxCount = hourly.reduce((max, item) => Math.max(max, item.count), 0);
  if (total === 0 || maxCount === 0) return { maxCount: 0, hours: [] as number[], total, share: 0 };
  const hours = hourly
    .filter((item) => item.count === maxCount)
    .map((item) => item.hour)
    .sort((a, b) => a - b);
  return { maxCount, hours, total, share: Math.round((maxCount / total) * 100) };
}

export function analyticsFormatPeakSummary(hours: number[]) {
  if (hours.length === 0) return 'Chưa có';
  if (hours.length === 1) return analyticsHourRange(hours[0]!);
  if (hours.length === 2) return `${analyticsHourLabel(hours[0]!)} & ${analyticsHourLabel(hours[1]!)}`;
  return `${analyticsHourLabel(hours[0]!)} (+${hours.length - 1} giờ)`;
}

const daypartBands = [
  { key: 'morning', label: 'Sáng', range: '06–11h', hours: [6, 7, 8, 9, 10, 11] },
  { key: 'afternoon', label: 'Trưa–Chiều', range: '12–17h', hours: [12, 13, 14, 15, 16, 17] },
  { key: 'evening', label: 'Tối', range: '18–22h', hours: [18, 19, 20, 21, 22] },
  { key: 'night', label: 'Đêm', range: '23–05h', hours: [23, 0, 1, 2, 3, 4, 5] }
] as const;

export function analyticsDaypartBreakdown(hourly: ModerationAnalytics['hourlySubmissions']) {
  const countsByHour = new Map(hourly.map((item) => [item.hour, item.count]));
  const total = hourly.reduce((sum, item) => sum + item.count, 0);
  const sums = daypartBands.map((band) => ({
    key: band.key,
    label: band.label,
    range: band.range,
    count: band.hours.reduce<number>((sum, hour) => sum + (countsByHour.get(hour) ?? 0), 0)
  }));
  const maxCount = Math.max(0, ...sums.map((item) => item.count));
  return sums.map((item) => ({
    ...item,
    share: total > 0 ? Math.round((item.count / total) * 100) : 0,
    isPeak: maxCount > 0 && item.count === maxCount
  }));
}

export function analyticsCategoryBreakdown(data: ModerationAnalytics, scope: CategoryScope) {
  const totalConfessions = scope === 'period' ? data.totals.submitted : data.snapshot.total;
  const uncategorized = scope === 'period' ? data.categories.periodUncategorized : data.categories.totalUncategorized;
  const rows = data.categories.items
    .map((item) => ({
      id: item.id,
      name: item.name,
      isActive: item.isActive,
      icon: item.icon,
      color: item.color,
      style: item.style,
      count: scope === 'period' ? item.periodCount : item.totalCount
    }))
    .filter((item) => item.isActive || item.count > 0)
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'vi'));
  const maxCount = Math.max(1, uncategorized, ...rows.map((row) => row.count));
  const activeCount = data.categories.items.filter((item) => item.isActive).length;
  return {
    totalConfessions,
    activeCount,
    uncategorized,
    uncategorizedShare: totalConfessions > 0 ? Math.round((uncategorized / totalConfessions) * 100) : 0,
    uncategorizedWidth: uncategorized > 0 ? Math.max(4, Math.round((uncategorized / maxCount) * 100)) : 0,
    items: rows.map((row) => ({
      ...row,
      share: totalConfessions > 0 ? Math.round((row.count / totalConfessions) * 100) : 0,
      widthPercent: row.count > 0 ? Math.max(4, Math.round((row.count / maxCount) * 100)) : 0
    }))
  };
}

export const ageLabels: Record<string, string> = {
  under6h: 'Dưới 6 giờ',
  '6to24h': '6–24 giờ',
  '1to3d': '1–3 ngày',
  over3d: 'Trên 3 ngày'
};
export const statusKeys = ['pending', 'published', 'hidden', 'rejected'] as const;
export function analyticsStatusData(data: ModerationAnalytics) {
  return statusKeys.map((key) => ({ key, count: data.snapshot[key], fill: `var(--status-${key})` }));
}
