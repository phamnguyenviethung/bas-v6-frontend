import {
  getApiAdminConfessions,
  getApiAdminConfessionsById,
  getApiAdminConfessionsByIdHistory,
  getApiAdminConfessionsSummary,
  patchApiAdminConfessionsByIdStatus,
  postApiAdminConfessionsApprove
} from '@bas/api/dashboard';
import { formatBytes } from '@bas/utils';
import type { MediaPreviewItem } from '@bas/utils';
import type { ConfessionStatus, ModerationConfession, StatusFilter } from '../types';
export function moderationParams(status: StatusFilter, search: string, cursor?: string) {
  return { status: status === 'all' ? undefined : status, search: search.trim() || undefined, cursor, limit: 20 };
}
export const loadModeration = (status: StatusFilter, search: string, cursor: string | undefined, signal: AbortSignal) =>
  getApiAdminConfessions(moderationParams(status, search, cursor), signal);
export const loadModerationSummary = (signal: AbortSignal) => getApiAdminConfessionsSummary(signal);
export const loadModerationDetail = (id: string, signal: AbortSignal) =>
  getApiAdminConfessionsById(encodeURIComponent(id), signal);
export const loadModerationHistory = (id: string, signal: AbortSignal) =>
  getApiAdminConfessionsByIdHistory(encodeURIComponent(id), signal);
export const changeConfessionStatus = (input: { id: string; status: ConfessionStatus; reason: string }) =>
  patchApiAdminConfessionsByIdStatus(encodeURIComponent(input.id), {
    status: input.status,
    reason: input.reason.trim() || undefined
  });
export const approveSelectedConfessions = (ids: string[]) => postApiAdminConfessionsApprove({ ids });
export function moderationMedia(item: ModerationConfession | undefined): MediaPreviewItem[] {
  return (item?.media ?? [])
    .slice()
    .sort((a, b) => a.position - b.position)
    .map((media, index) => ({
      id: media.id,
      src: media.url,
      title: `${media.type === 'video' ? 'Video' : 'Ảnh'} ${index + 1}`,
      type: media.type,
      sizeLabel: media.bytes == null ? 'Chưa rõ dung lượng' : formatBytes(media.bytes)
    }));
}
export function parseStatusFilter(value: string): StatusFilter {
  return ['pending', 'published', 'hidden', 'rejected'].includes(value) ? (value as ConfessionStatus) : 'all';
}

const submissionDay = new Intl.DateTimeFormat('vi-VN', {
  timeZone: 'Asia/Ho_Chi_Minh',
  day: '2-digit',
  month: '2-digit',
  year: 'numeric'
});

/** The API returns each page newest first, including when a day spans pages. */
export function groupConfessionsByDay(items: ModerationConfession[]) {
  const days = new Map<string, ModerationConfession[]>();
  for (const item of items) {
    const date = new Date(item.createdAt);
    const day = Number.isNaN(date.getTime()) ? 'Không rõ ngày gửi' : submissionDay.format(date);
    const group = days.get(day);
    if (group) group.push(item);
    else days.set(day, [item]);
  }
  return Array.from(days, ([day, items]) => ({ day, items }));
}
