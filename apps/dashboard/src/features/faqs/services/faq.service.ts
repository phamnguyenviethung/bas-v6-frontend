import { getApiAdminFaqs, putApiAdminFaqs } from '@bas/api/dashboard';
import {
  basicRichTextPlainText,
  emptyBasicRichText,
  isBasicRichTextDocument,
  isBasicTextColor,
  type BasicRichTextDocument,
  type BasicTextMark,
  type BasicTextNode
} from '@bas/utils';
import type { JSONContent } from '@tiptap/react';
import type { FaqItem, FaqRecord, FaqValues } from '../types';

export function parseFaqRecord(record: Awaited<ReturnType<typeof getApiAdminFaqs>>): FaqRecord {
  if (
    !Number.isSafeInteger(record.revision) ||
    Number(record.revision) < 0 ||
    !record.items.every((item) => isBasicRichTextDocument(item.answer))
  )
    throw new Error('Invalid FAQ response');
  return { ...record, revision: Number(record.revision), items: record.items as FaqItem[] };
}
export async function loadFaqs(signal?: AbortSignal) {
  return parseFaqRecord(await getApiAdminFaqs(signal));
}
export async function saveFaqs(values: FaqValues) {
  return parseFaqRecord(await putApiAdminFaqs(values));
}
export function newFaq(): FaqItem {
  return { id: crypto.randomUUID(), question: '', answer: emptyBasicRichText(), visible: true };
}
export function validateFaqs(items: FaqItem[]) {
  const errors: Record<string, string> = {};
  for (const item of items) {
    if (!item.question.trim()) errors[`${item.id}:question`] = 'Nhập câu hỏi.';
    if (!isBasicRichTextDocument(item.answer) || !basicRichTextPlainText(item.answer).trim())
      errors[`${item.id}:answer`] = 'Nhập câu trả lời.';
  }
  return errors;
}
export function moveFaq(items: FaqItem[], id: string, direction: -1 | 1) {
  const next = [...items],
    from = next.findIndex((item) => item.id === id),
    to = from + direction;
  if (from < 0 || to < 0 || to >= next.length) return items;
  [next[from], next[to]] = [next[to]!, next[from]!];
  return next;
}
/** Drop empty/default attributes produced by pasted HTML or editor extensions. */
export function editorAnswer(json: JSONContent): BasicRichTextDocument {
  const content = (json.content ?? [])
    .filter((node) => node.type === 'paragraph')
    .map((paragraph) => ({
      type: 'paragraph' as const,
      content: (paragraph.content ?? []).flatMap((node): BasicTextNode[] => {
        if (node.type === 'hardBreak') return [{ type: 'hardBreak' }];
        if (node.type !== 'text' || !node.text) return [];
        const marks: BasicTextMark[] = (node.marks ?? []).flatMap((mark): BasicTextMark[] => {
          if (mark.type === 'bold' || mark.type === 'italic') return [{ type: mark.type }];
          if (mark.type === 'textStyle' && isBasicTextColor(mark.attrs?.color))
            return [{ type: 'textStyle', attrs: { color: mark.attrs.color } }];
          return [];
        });
        return [{ type: 'text', text: node.text, ...(marks.length ? { marks } : {}) }];
      })
    }));
  return { type: 'doc', content: content.length ? content : [{ type: 'paragraph' }] };
}

export function filterFaqs(items: FaqItem[], search: string) {
  const normalize = (text: string) =>
    text
      .toLocaleLowerCase('vi')
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .replace(/đ/g, 'd');
  const needle = normalize(search.trim());
  return needle
    ? items.filter((item) => normalize(`${item.question} ${basicRichTextPlainText(item.answer)}`).includes(needle))
    : items;
}
