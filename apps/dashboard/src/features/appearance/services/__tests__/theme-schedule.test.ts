import { expect, test } from 'bun:test';
import {
  describeCurrent,
  emptyDraft,
  fromVnInput,
  presentSchedule,
  scheduleConflictMessage,
  scheduleStatus,
  sortSchedules,
  toVnInput,
  validateDraft
} from '../theme-schedule.service';
import { schedulesKey } from '../../queries/theme-schedules';
import type { ThemeSchedule } from '../../types';

const schedule = (over: Partial<ThemeSchedule> = {}): ThemeSchedule => ({
  id: 's1',
  themeId: 'xmas',
  decorEnabled: true,
  effectsEnabled: true,
  label: 'Giáng sinh',
  startsAt: '2026-12-19T17:00:00.000Z',
  endsAt: '2026-12-25T17:00:00.000Z',
  createdAt: '2026-12-01T00:00:00.000Z',
  updatedAt: '2026-12-01T00:00:00.000Z',
  updatedBy: null,
  ...over
});

test('date inputs are Vietnam wall-clock time', () => {
  expect(toVnInput('2026-12-19T17:00:00.000Z')).toBe('2026-12-20T00:00');
  expect(fromVnInput('2026-12-20T00:00')).toBe('2026-12-19T17:00:00.000Z');
});

test('status follows the half-open range', () => {
  const item = schedule();
  expect(scheduleStatus(item, Date.parse(item.startsAt) - 1)).toBe('upcoming');
  expect(scheduleStatus(item, Date.parse(item.startsAt))).toBe('running');
  expect(scheduleStatus(item, Date.parse(item.endsAt))).toBe('ended');
});

test('cards show the label, Vietnam time range and settings', () => {
  const card = presentSchedule(schedule(), Date.parse('2026-12-21T00:00:00Z'));
  expect(card).toMatchObject({
    title: 'Giáng sinh',
    day: '20',
    month: 'Th12',
    status: 'running',
    statusLabel: 'Đang chạy'
  });
  expect(card.range).toBe('20/12/2026 00:00 → 26/12/2026 00:00');
  expect(card.details).toBe('Trang trí + hiệu ứng');
  expect(presentSchedule(schedule({ label: null, themeId: 'default', effectsEnabled: false })).title).toBe(
    'Theme Mặc định'
  );
  expect(presentSchedule(schedule({ label: null, themeId: 'new-year', effectsEnabled: true }))).toMatchObject({
    title: 'Theme Tết Tây',
    themeName: 'Tết Tây'
  });
  expect(presentSchedule(schedule({ label: null, themeId: 'tet', effectsEnabled: true }))).toMatchObject({
    title: 'Theme Tết cổ truyền',
    themeName: 'Tết cổ truyền'
  });
  expect(presentSchedule(schedule({ label: null, themeId: 'exam', effectsEnabled: true }))).toMatchObject({
    title: 'Theme Thi đại học',
    themeName: 'Thi đại học'
  });
  expect(presentSchedule(schedule({ label: null, themeId: 'teachers-day', effectsEnabled: true }))).toMatchObject({
    title: 'Theme 20/11',
    themeName: '20/11'
  });
  expect(presentSchedule(schedule({ label: null, themeId: 'vietnam', effectsEnabled: true }))).toMatchObject({
    title: 'Theme Việt Nam',
    themeName: 'Việt Nam'
  });
});

test('running schedules come first, then upcoming by start, then the most recently ended', () => {
  const now = Date.parse('2027-01-10T00:00:00Z');
  const list = [
    schedule({ id: 'old', startsAt: '2026-01-01T00:00:00Z', endsAt: '2026-01-02T00:00:00Z' }),
    schedule({ id: 'later', startsAt: '2027-03-01T00:00:00Z', endsAt: '2027-03-02T00:00:00Z' }),
    schedule({ id: 'now', startsAt: '2027-01-01T00:00:00Z', endsAt: '2027-01-20T00:00:00Z' }),
    schedule({ id: 'soon', startsAt: '2027-02-01T00:00:00Z', endsAt: '2027-02-02T00:00:00Z' }),
    schedule({ id: 'recent', startsAt: '2026-12-01T00:00:00Z', endsAt: '2026-12-02T00:00:00Z' })
  ];
  const sorted = sortSchedules(
    list.map((item) => presentSchedule(item, now)),
    list
  );
  expect(sorted.map((item) => item.id)).toEqual(['now', 'soon', 'later', 'recent', 'old']);
});

test('drafts start at the next full hour and validate the range', () => {
  const now = Date.parse('2026-12-05T03:20:00Z');
  const draft = emptyDraft(now);
  expect(draft.startsAt).toBe('2026-12-05T11:00');
  expect(draft.endsAt).toBe('2026-12-06T11:00');
  expect(validateDraft(draft, false, now)).toBeUndefined();
  expect(validateDraft({ ...draft, endsAt: draft.startsAt }, false, now)?.field).toBe('endsAt');
  expect(validateDraft({ ...draft, startsAt: '' }, false, now)?.field).toBe('startsAt');
  const past = { ...draft, startsAt: '2026-12-01T00:00', endsAt: '2026-12-02T00:00' };
  expect(validateDraft(past, false, now)?.message).toContain('đã kết thúc');
  expect(validateDraft(past, true, now)).toBeUndefined();
  expect(validateDraft({ ...draft, label: 'x'.repeat(81) }, false, now)?.field).toBe('label');
});

test('overlap errors name the conflicting schedule', () => {
  const error = {
    response: {
      status: 409,
      data: { conflict: { label: 'Tết', startsAt: '2027-01-31T17:00:00Z', endsAt: '2027-02-09T17:00:00Z' } }
    }
  };
  expect(scheduleConflictMessage(error)).toBe(
    'Trùng với “Tết” (01/02/2027 00:00 → 10/02/2027 00:00). Hãy chọn khoảng thời gian khác.'
  );
  expect(scheduleConflictMessage({ response: { status: 409, data: {} } })).toContain('trùng');
});

test('banner explains whether a schedule or the default is showing', () => {
  expect(
    describeCurrent({
      themeId: 'xmas',
      decorEnabled: true,
      effectsEnabled: true,
      source: 'schedule',
      label: 'Giáng sinh',
      activeUntil: '2026-12-25T17:00:00Z'
    })
  ).toMatchObject({ scheduled: true, title: 'Đang chạy: Giáng sinh' });
  const fallback = describeCurrent({
    themeId: 'default',
    decorEnabled: true,
    effectsEnabled: false,
    source: 'default',
    label: null,
    activeUntil: null
  });
  expect(fallback).toMatchObject({ scheduled: false, title: 'Không có lịch nào đang chạy' });
});

test('schedule caches are isolated per user', () => {
  expect(schedulesKey('u1')).not.toEqual(schedulesKey('u2'));
});
