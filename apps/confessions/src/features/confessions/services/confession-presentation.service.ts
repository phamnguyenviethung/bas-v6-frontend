import type { Confession } from '../types';
import { statusActorLabel } from '@bas/utils';

const statuses = { published: 'Đã đăng', pending: 'Chờ duyệt', hidden: 'Đã ẩn', rejected: 'Không được duyệt' } as const;
const timestamp = new Intl.DateTimeFormat('vi-VN', {
  dateStyle: 'medium',
  timeStyle: 'short',
  timeZone: 'Asia/Ho_Chi_Minh'
});
const date = new Intl.DateTimeFormat('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });

export function presentConfession(confession: Confession) {
  const createdAt = new Date(confession.createdAt);
  return {
    shortId: confession.id?.slice(0, 8) ?? '',
    actorLabel: statusActorLabel(confession.statusAppliedBy),
    appliedTimestamp: confession.statusAppliedAt
      ? timestamp.format(new Date(confession.statusAppliedAt))
      : 'Chưa có thông tin',
    statusLabel: statuses[confession.status],
    statusVariant: confession.status === 'published' ? ('secondary' as const) : ('outline' as const),
    timestamp: timestamp.format(createdAt),
    title: `Confession ngày ${date.format(createdAt)}`,
    canExpand: confession.content.length > 500 || confession.content.split('\n').length > 7
  };
}
