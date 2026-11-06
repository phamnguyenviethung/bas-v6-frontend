import { formatDateTime } from '@bas/utils';
import type { ModerationConfession } from '../types';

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
