import {
  deleteApiAdminAppearanceSchedulesById,
  getApiAdminAppearanceSchedules,
  getApiDashboardAppearance,
  getApiSiteAppearance,
  patchApiAdminAppearanceSchedulesById,
  postApiAdminAppearanceSchedules
} from '@bas/api/dashboard';
import { formatDateTime } from '@bas/utils';
import type {
  Appearance,
  AppearanceTarget,
  ResolvedAppearance,
  ScheduleCardModel,
  ScheduleDraft,
  ScheduleFieldError,
  ScheduleStatus,
  ThemeSchedule
} from '../types';

// Vietnam has no daylight saving time, so the offset is constant.
const VN_OFFSET = '+07:00';
const VN_OFFSET_MS = 7 * 60 * 60 * 1000;
const HOUR_MS = 60 * 60 * 1000;
export const SCHEDULE_LABEL_MAX = 80;

export const themeNames: Record<Appearance['themeId'], string> = {
  default: 'Mặc định',
  xmas: 'Xmas',
  'new-year': 'Tết Tây',
  tet: 'Tết cổ truyền',
  'womens-day': '8/3',
  graduation: 'Tổng kết cấp 3',
  summer: 'Mùa hè',
  exam: 'Thi đại học',
  'back-to-school': 'Tựu trường',
  'teachers-day': '20/11',
  vietnam: 'Việt Nam'
};
const statusLabels: Record<ScheduleStatus, string> = {
  running: 'Đang chạy',
  upcoming: 'Sắp tới',
  ended: 'Đã kết thúc'
};

export function loadSchedules(includeEnded: boolean, signal?: AbortSignal) {
  return getApiAdminAppearanceSchedules(includeEnded ? { includeEnded } : undefined, signal);
}

export function loadResolvedAppearance(target: AppearanceTarget, signal?: AbortSignal): Promise<ResolvedAppearance> {
  return target === 'dashboard' ? getApiDashboardAppearance(signal) : getApiSiteAppearance(signal);
}

export function saveSchedule(draft: ScheduleDraft, id?: string) {
  const body = {
    themeId: draft.themeId,
    decorEnabled: draft.decorEnabled,
    effectsEnabled: draft.effectsEnabled,
    label: draft.label.trim() || null,
    startsAt: fromVnInput(draft.startsAt),
    endsAt: fromVnInput(draft.endsAt)
  };
  return id ? patchApiAdminAppearanceSchedulesById(id, body) : postApiAdminAppearanceSchedules(body);
}

export function removeSchedule(id: string) {
  return deleteApiAdminAppearanceSchedulesById(id);
}

export function toVnInput(value: string | Date) {
  return new Date(new Date(value).getTime() + VN_OFFSET_MS).toISOString().slice(0, 16);
}

export function fromVnInput(value: string) {
  return new Date(`${value}:00${VN_OFFSET}`).toISOString();
}

export function scheduleStatus(schedule: Pick<ThemeSchedule, 'startsAt' | 'endsAt'>, now = Date.now()): ScheduleStatus {
  if (Date.parse(schedule.endsAt) <= now) return 'ended';
  return Date.parse(schedule.startsAt) <= now ? 'running' : 'upcoming';
}

export function emptyDraft(now = Date.now()): ScheduleDraft {
  const start = Math.ceil(now / HOUR_MS) * HOUR_MS;
  return {
    themeId: 'xmas',
    decorEnabled: true,
    effectsEnabled: true,
    label: '',
    startsAt: toVnInput(new Date(start)),
    endsAt: toVnInput(new Date(start + 24 * HOUR_MS))
  };
}

export function draftFromSchedule(schedule: ThemeSchedule): ScheduleDraft {
  return {
    themeId: schedule.themeId,
    decorEnabled: schedule.decorEnabled,
    effectsEnabled: schedule.effectsEnabled,
    label: schedule.label ?? '',
    startsAt: toVnInput(schedule.startsAt),
    endsAt: toVnInput(schedule.endsAt)
  };
}

export function validateDraft(
  draft: ScheduleDraft,
  editing: boolean,
  now = Date.now()
): ScheduleFieldError | undefined {
  if (!draft.startsAt || Number.isNaN(Date.parse(fromVnInputSafe(draft.startsAt))))
    return { field: 'startsAt', message: 'Chọn thời điểm bắt đầu.' };
  if (!draft.endsAt || Number.isNaN(Date.parse(fromVnInputSafe(draft.endsAt))))
    return { field: 'endsAt', message: 'Chọn thời điểm kết thúc.' };
  const start = Date.parse(fromVnInput(draft.startsAt));
  const end = Date.parse(fromVnInput(draft.endsAt));
  if (end <= start) return { field: 'endsAt', message: 'Thời điểm kết thúc phải sau thời điểm bắt đầu.' };
  if (!editing && end <= now) return { field: 'endsAt', message: 'Khoảng thời gian này đã kết thúc.' };
  if (draft.label.trim().length > SCHEDULE_LABEL_MAX)
    return { field: 'label', message: `Tên lịch tối đa ${SCHEDULE_LABEL_MAX} ký tự.` };
  return undefined;
}

function fromVnInputSafe(value: string) {
  try {
    return fromVnInput(value);
  } catch {
    return '';
  }
}

export function scheduleRange(schedule: Pick<ThemeSchedule, 'startsAt' | 'endsAt'>) {
  return `${formatDateTime(schedule.startsAt)} → ${formatDateTime(schedule.endsAt)}`;
}

export function presentSchedule(schedule: ThemeSchedule, now = Date.now()): ScheduleCardModel {
  const status = scheduleStatus(schedule, now);
  const themeName = themeNames[schedule.themeId];
  const details = schedule.decorEnabled
    ? schedule.effectsEnabled
      ? 'Trang trí + hiệu ứng'
      : 'Chỉ trang trí'
    : 'Không trang trí';
  const [, month, day] = toVnInput(schedule.startsAt).slice(0, 10).split('-');
  return {
    id: schedule.id,
    title: schedule.label || `Theme ${themeName}`,
    day: day!,
    month: `Th${Number(month)}`,
    themeName,
    themeId: schedule.themeId,
    range: scheduleRange(schedule),
    details,
    status,
    statusLabel: statusLabels[status]
  };
}

/** Running first, then upcoming by start, then ended (most recent first). */
export function sortSchedules(items: ScheduleCardModel[], schedules: ThemeSchedule[]) {
  const starts = new Map(schedules.map((item) => [item.id, Date.parse(item.startsAt)]));
  const rank: Record<ScheduleStatus, number> = { running: 0, upcoming: 1, ended: 2 };
  return [...items].sort((a, b) => {
    if (a.status !== b.status) return rank[a.status] - rank[b.status];
    const diff = (starts.get(a.id) ?? 0) - (starts.get(b.id) ?? 0);
    return a.status === 'ended' ? -diff : diff;
  });
}

export function describeCurrent(resolved: ResolvedAppearance) {
  const themeName = themeNames[resolved.themeId];
  if (resolved.source === 'schedule') {
    return {
      scheduled: true,
      title: `Đang chạy: ${resolved.label || `Theme ${themeName}`}`,
      detail: resolved.activeUntil
        ? `Confessions và Dashboard dùng theme ${themeName} đến ${formatDateTime(resolved.activeUntil)}.`
        : `Confessions và Dashboard dùng theme ${themeName}.`
    };
  }
  return {
    scheduled: false,
    title: 'Không có lịch nào đang chạy',
    detail: resolved.activeUntil
      ? `Mỗi app dùng theme mặc định riêng. Lịch kế tiếp bắt đầu lúc ${formatDateTime(resolved.activeUntil)}.`
      : 'Mỗi app dùng theme mặc định riêng.'
  };
}

type ConflictBody = { message?: string; conflict?: { label: string | null; startsAt: string; endsAt: string } };

export function scheduleConflictMessage(error: unknown) {
  const data =
    error && typeof error === 'object' && 'response' in error
      ? ((error as { response?: { data?: ConflictBody } }).response?.data ?? undefined)
      : undefined;
  const conflict = data?.conflict;
  if (!conflict) return 'Khoảng thời gian này trùng với một lịch khác.';
  const name = conflict.label ? `“${conflict.label}”` : 'một lịch khác';
  return `Trùng với ${name} (${scheduleRange(conflict)}). Hãy chọn khoảng thời gian khác.`;
}
