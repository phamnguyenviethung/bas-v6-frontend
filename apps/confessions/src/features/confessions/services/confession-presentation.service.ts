import type { Confession } from '../types';
import { formatDate, formatDateTime, statusActorLabel } from '@bas/utils';

const statuses = { published: 'Đã đăng', pending: 'Chờ duyệt', hidden: 'Đã ẩn', rejected: 'Không được duyệt' } as const;

export function presentConfession(confession: Confession) {
  const createdAt = new Date(confession.createdAt);
  return {
    shortId: confession.id?.slice(0, 8) ?? '',
    actorLabel: statusActorLabel(confession.statusAppliedBy),
    appliedTimestamp: confession.statusAppliedAt ? formatDateTime(confession.statusAppliedAt) : 'Chưa có thông tin',
    statusLabel: statuses[confession.status],
    statusVariant: confession.status === 'published' ? ('secondary' as const) : ('outline' as const),
    timestamp: formatDateTime(createdAt),
    title: `Confession ngày ${formatDate(createdAt)}`,
    canExpand: confession.content.length > 500 || confession.content.split('\n').length > 7
  };
}
