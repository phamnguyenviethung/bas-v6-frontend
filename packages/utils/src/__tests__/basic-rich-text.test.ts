import { expect, test } from 'bun:test';
import { basicRichTextPlainText, emptyBasicRichText, isBasicRichTextDocument } from '../basic-rich-text';

test('preserves Vietnamese, combined marks, paragraphs and hard breaks', () => {
  const doc = {
    type: 'doc',
    content: [
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'Xin chào',
            marks: [
              { type: 'bold' },
              { type: 'italic' },
              { type: 'textStyle', attrs: { color: 'var(--faq-color-red)' } }
            ]
          },
          { type: 'hardBreak' },
          { type: 'text', text: 'BAS' }
        ]
      },
      { type: 'paragraph', content: [{ type: 'text', text: 'Cảm ơn.' }] }
    ]
  };
  expect(isBasicRichTextDocument(doc)).toBe(true);
  if (isBasicRichTextDocument(doc)) expect(basicRichTextPlainText(doc)).toBe('Xin chào\nBAS\nCảm ơn.');
  expect(basicRichTextPlainText(emptyBasicRichText())).toBe('');
});
test('rejects arbitrary HTML, CSS, links, unknown attributes and unsupported nodes', () => {
  const text = (node: unknown) => ({ type: 'doc', content: [{ type: 'paragraph', content: [node] }] });
  for (const value of [
    null,
    [],
    '<script>alert(1)</script>',
    { type: 'doc', content: [] },
    text({ type: 'image', attrs: { src: 'javascript:alert(1)' } }),
    text({ type: 'text', text: 'x', marks: [{ type: 'link', attrs: { href: 'javascript:x' } }] }),
    text({ type: 'text', text: 'x', marks: [{ type: 'textStyle', attrs: { color: 'red;position:fixed' } }] }),
    text({ type: 'text', text: 'x', onclick: 'alert(1)' }),
    text({ type: 'hardBreak', attrs: { onclick: 'x' } })
  ])
    expect(isBasicRichTextDocument(value)).toBe(false);
});
