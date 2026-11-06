import { getApiAdminConfessionsPendingInsights } from '@bas/api/dashboard';
import { formatDate } from '@bas/utils';
import type { PendingInsights, PendingInsightsView } from '../types';

export const MAX_VISIBLE_CATEGORIES = 8;

export const loadPendingInsights = (signal: AbortSignal) => getApiAdminConfessionsPendingInsights(signal);

export function summarizePendingInsights(data: PendingInsights): PendingInsightsView | undefined {
  if (data.total <= 0) return undefined;
  const share = (count: number) => Math.min(1, count / data.total);
  const chips = data.categories.map((category) => ({
    id: category.id,
    name: category.isActive ? category.name : `${category.name} (ngừng hoạt động)`,
    count: category.count,
    share: share(category.count),
    muted: false
  }));
  if (data.uncategorized > 0)
    chips.push({
      id: 'uncategorized',
      name: 'Chưa phân loại',
      count: data.uncategorized,
      share: share(data.uncategorized),
      muted: true
    });
  chips.sort((a, b) => b.count - a.count || Number(a.muted) - Number(b.muted) || a.name.localeCompare(b.name, 'vi'));
  return {
    stats: [
      { label: 'Chờ duyệt', value: String(data.total) },
      { label: 'Quá 24 giờ', value: String(data.overdue), warn: data.overdue > 0 },
      { label: 'Có ảnh/video', value: String(data.withMedia) },
      { label: 'Cũ nhất', value: data.oldestAt ? formatDate(data.oldestAt) : '—' }
    ],
    chips: chips.slice(0, MAX_VISIBLE_CATEGORIES),
    hiddenCount: Math.max(0, chips.length - MAX_VISIBLE_CATEGORIES)
  };
}
