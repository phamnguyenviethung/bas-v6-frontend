import { getApiAdminConfessionsPendingInsights } from '@bas/api/dashboard';
import { formatDate } from '@bas/utils';
import type { ModerationSummary, PendingInsights, PendingInsightsView } from '../types';

export const MAX_VISIBLE_CATEGORIES = 8;

export const loadPendingInsights = (signal: AbortSignal) => getApiAdminConfessionsPendingInsights(signal);

export function summarizePendingInsights(data: PendingInsights, summary?: ModerationSummary): PendingInsightsView {
  const totalPending = Math.max(0, data.total);
  const share = (count: number) => (totalPending > 0 ? Math.min(1, count / totalPending) : 0);
  const chips =
    totalPending > 0
      ? data.categories.map((category) => ({
          id: category.id,
          name: category.isActive ? category.name : `${category.name} (ngừng hoạt động)`,
          isActive: category.isActive,
          icon: category.icon,
          color: category.color,
          style: category.style,
          count: category.count,
          share: share(category.count),
          muted: false
        }))
      : [];
  if (totalPending > 0 && data.uncategorized > 0)
    chips.push({
      id: 'uncategorized',
      name: 'Chưa phân loại',
      isActive: false,
      icon: null,
      color: null,
      style: null,
      count: data.uncategorized,
      share: share(data.uncategorized),
      muted: true
    });
  chips.sort((a, b) => b.count - a.count || Number(a.muted) - Number(b.muted) || a.name.localeCompare(b.name, 'vi'));

  const pendingDetail =
    totalPending === 0
      ? 'Hàng chờ trống'
      : data.withMedia > 0
        ? `${data.withMedia} có ảnh/video`
        : 'Không có tệp đính kèm';

  const overdueDetail = data.oldestAt ? `Cũ nhất ${formatDate(data.oldestAt)}` : 'Không có bài tồn';

  return {
    stats: [
      {
        label: 'Chờ duyệt',
        value: String(totalPending),
        detail: pendingDetail,
        tone: totalPending > 0 ? 'pending' : 'published'
      },
      {
        label: 'Quá 24 giờ',
        value: String(data.overdue),
        detail: overdueDetail,
        warn: data.overdue > 0
      },
      {
        label: 'Đã đăng',
        value: summary ? String(summary.published) : '—',
        detail: summary ? `Tổng ${summary.total} bài` : undefined,
        tone: 'published'
      },
      {
        label: 'Từ chối',
        value: summary ? String(summary.rejected) : '—',
        detail: summary ? `${summary.hidden} đã ẩn` : undefined,
        tone: summary && summary.rejected > 0 ? 'rejected' : 'muted'
      }
    ],
    chips: chips.slice(0, MAX_VISIBLE_CATEGORIES),
    hiddenCount: Math.max(0, chips.length - MAX_VISIBLE_CATEGORIES)
  };
}
