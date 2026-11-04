import type { Confession } from '../types';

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
    statusLabel: statuses[confession.status],
    statusVariant: confession.status === 'published' ? ('secondary' as const) : ('outline' as const),
    timestamp: timestamp.format(createdAt),
    title: `Confession ngày ${date.format(createdAt)}`,
    canExpand: confession.content.length > 500 || confession.content.split('\n').length > 7,
    mediaDescription: `Ẩn danh với cộng đồng${confession.media.length > 0 ? ` · ${confession.media.length} tệp đính kèm` : ''}`
  };
}
