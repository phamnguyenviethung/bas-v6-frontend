import type { GetApiAdminConfessionsAnalytics200 } from '@bas/api/dashboard';
import { formatDate, formatDateTime } from '@bas/utils';
export type ModerationAnalytics = GetApiAdminConfessionsAnalytics200;
export type AnalyticsPeriod = 1 | 7 | 15 | 30;
export const analyticsPeriodOptions = [
  { value: '1', label: '24 giờ qua' },
  { value: '7', label: '7 ngày gần nhất' },
  { value: '15', label: '15 ngày gần nhất' },
  { value: '30', label: '30 ngày gần nhất' }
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
