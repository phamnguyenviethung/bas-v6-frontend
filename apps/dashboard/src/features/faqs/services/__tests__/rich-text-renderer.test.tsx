import { expect, test } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { BasicRichText } from '@bas/ui/components/basic-rich-text';

test('SSR escapes markup, combines marks and keeps line breaks', () => {
  const html = renderToStaticMarkup(
    <BasicRichText
      document={{
        type: 'doc',
        content: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: '<script>Xin chào</script>',
                marks: [
                  { type: 'bold' },
                  { type: 'italic' },
                  { type: 'textStyle', attrs: { color: 'var(--faq-color-red)' } }
                ]
              },
              { type: 'hardBreak' },
              { type: 'text', text: 'BAS' }
            ]
          }
        ]
      }}
    />
  );
  expect(html).toContain('&lt;script&gt;Xin chào&lt;/script&gt;');
  expect(html).toContain('<strong>');
  expect(html).toContain('<em>');
  expect(html).toContain('<br/>');
  expect(html).toContain('color:var(--faq-color-red)');
  expect(html).not.toContain('<script>');
});
