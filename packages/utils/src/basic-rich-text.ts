/** The small, portable subset of Tiptap JSON supported by the FAQ editor. */
export const basicTextColors = ['red', 'orange', 'green', 'blue', 'purple'] as const;
export type BasicTextColor = `var(--faq-color-${(typeof basicTextColors)[number]})`;
export type BasicTextMark =
  | { type: 'bold' }
  | { type: 'italic' }
  | { type: 'textStyle'; attrs: { color: BasicTextColor } };
export type BasicTextNode = { type: 'text'; text: string; marks?: BasicTextMark[] } | { type: 'hardBreak' };
export type BasicRichTextDocument = { type: 'doc'; content: { type: 'paragraph'; content?: BasicTextNode[] }[] };
const object = (value: unknown): value is Record<string, unknown> =>
  Boolean(value && typeof value === 'object' && !Array.isArray(value));
const keys = (value: Record<string, unknown>, allowed: string[]) =>
  Object.keys(value).every((key) => allowed.includes(key));
export function isBasicTextColor(value: unknown): value is BasicTextColor {
  return basicTextColors.some((color) => value === `var(--faq-color-${color})`);
}
export function isBasicRichTextDocument(value: unknown): value is BasicRichTextDocument {
  if (
    !object(value) ||
    !keys(value, ['type', 'content']) ||
    value.type !== 'doc' ||
    !Array.isArray(value.content) ||
    value.content.length === 0
  )
    return false;
  return value.content.every(
    (paragraph) =>
      object(paragraph) &&
      keys(paragraph, ['type', 'content']) &&
      paragraph.type === 'paragraph' &&
      (paragraph.content === undefined ||
        (Array.isArray(paragraph.content) &&
          paragraph.content.every((node) => {
            if (!object(node)) return false;
            if (node.type === 'hardBreak') return keys(node, ['type']);
            if (
              node.type !== 'text' ||
              !keys(node, ['type', 'text', 'marks']) ||
              typeof node.text !== 'string' ||
              node.text.length === 0
            )
              return false;
            return (
              node.marks === undefined ||
              (Array.isArray(node.marks) &&
                node.marks.every((mark) => {
                  if (!object(mark)) return false;
                  if (mark.type === 'bold' || mark.type === 'italic') return keys(mark, ['type']);
                  return (
                    mark.type === 'textStyle' &&
                    keys(mark, ['type', 'attrs']) &&
                    object(mark.attrs) &&
                    keys(mark.attrs, ['color']) &&
                    isBasicTextColor(mark.attrs.color)
                  );
                }))
            );
          })))
  );
}
export const emptyBasicRichText = (): BasicRichTextDocument => ({ type: 'doc', content: [{ type: 'paragraph' }] });
export function basicRichTextPlainText(document: BasicRichTextDocument) {
  return document.content
    .map((paragraph) => (paragraph.content ?? []).map((node) => (node.type === 'text' ? node.text : '\n')).join(''))
    .join('\n');
}
