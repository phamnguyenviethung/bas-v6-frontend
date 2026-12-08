import { formatDateTime } from '@bas/utils';
import type { ApprovalCopyState, ApprovalPresetSort, ModerationConfession } from '../types';

type TemplateData = { timeString: string; content: string };
// Ported from phamnguyenviethung/bas src/utils/generateTemplate.js (83184efc).
export function generateHTMLTemplate(data: TemplateData, number: number) {
  return `<p>#${number}</p>
  <p>Gửi vào lúc: ${data.timeString}</p><br/>
  <p>${data.content}</p>`;
}
export function generateTextTemplate(data: TemplateData, number: number) {
  return `\n#${number}\nGửi vào lúc: ${data.timeString}\n\n${data.content}`;
}

export const templateTime = (value: string) => formatDateTime(value);
export function selectedPendingConfessions(items: ModerationConfession[], ids: ReadonlySet<string>) {
  return items.filter((item) => item.status === 'pending' && ids.has(item.id));
}
/** Sort by submit time; ties keep a stable order by id. Never mutates the input. */
export function sortApprovalItems(items: ModerationConfession[], mode: ApprovalPresetSort) {
  const direction = mode === 'oldest' ? 1 : -1;
  return [...items].sort((a, b) => {
    const diff = Date.parse(a.createdAt) - Date.parse(b.createdAt);
    if (diff) return diff * direction;
    return a.id < b.id ? -direction : a.id > b.id ? direction : 0;
  });
}
/** Move one item to `toIndex` (clamped). Returns the same array when nothing changes. */
export function moveApprovalItem(items: ModerationConfession[], id: string, toIndex: number) {
  const from = items.findIndex((item) => item.id === id);
  if (from < 0 || !Number.isInteger(toIndex)) return items;
  const to = Math.min(Math.max(toIndex, 0), items.length - 1);
  if (to === from) return items;
  const next = [...items];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item!);
  return next;
}
export function buildApprovalTemplate(items: ModerationConfession[], start: string) {
  const number = Number(start);
  const valid =
    /^[1-9]\d*$/.test(start) &&
    Number.isSafeInteger(number) &&
    Number.isSafeInteger(number + Math.max(items.length - 1, 0));
  if (!valid) return { entries: [], text: '', error: 'Nhập số nguyên dương hợp lệ để đánh số các bài đã chọn.' };
  const entries = items.map((item, index) => ({
    id: item.id,
    content: item.content,
    timeString: templateTime(item.createdAt),
    number: number + index
  }));
  return {
    entries,
    text: entries.map((entry) => generateTextTemplate(entry, entry.number)).join('\n================='),
    error: undefined
  };
}
/** Whether the clipboard holds the template that will be approved. */
export function approvalCopyState(copiedText: string | null, currentText: string): ApprovalCopyState {
  if (copiedText === null) return 'none';
  return copiedText === currentText ? 'current' : 'stale';
}
