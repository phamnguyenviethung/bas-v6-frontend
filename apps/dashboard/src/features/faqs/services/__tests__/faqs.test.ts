import { expect, test } from 'bun:test';
import { filterFaqs, editorAnswer, moveFaq, newFaq, validateFaqs } from '../faq.service';

test('requires content even for hidden FAQs and keeps order and stable IDs', () => {
  const a = newFaq(),
    b = newFaq();
  expect(Object.keys(validateFaqs([{ ...a, visible: false }]))).toHaveLength(2);
  const answer = editorAnswer({
    type: 'doc',
    content: [{ type: 'paragraph', content: [{ type: 'text', text: '  ' }, { type: 'hardBreak' }] }]
  });
  expect(validateFaqs([{ ...a, question: 'Câu hỏi', answer }])[`${a.id}:answer`]).toBeDefined();
  expect(moveFaq([a, b], a.id, 1).map((item) => item.id)).toEqual([b.id, a.id]);
  expect(moveFaq([a, b], a.id, -1)).toEqual([a, b]);
  expect(moveFaq([a, b], 'missing', 1)).toEqual([a, b]);
  expect(validateFaqs([])).toEqual({});
});
test('normalizes pasted/editor attributes without losing supported marks or text', () => {
  const doc = editorAnswer({
    type: 'doc',
    content: [
      {
        type: 'paragraph',
        attrs: { align: 'left' },
        content: [
          {
            type: 'text',
            text: '<script>Xin chào</script>',
            marks: [
              { type: 'bold' },
              { type: 'italic' },
              { type: 'textStyle', attrs: { color: 'var(--faq-color-blue)' } },
              { type: 'link', attrs: { href: 'javascript:x' } }
            ]
          },
          { type: 'text', text: 'BAS', marks: [{ type: 'textStyle', attrs: { color: null } }] },
          { type: 'hardBreak', marks: [{ type: 'bold' }] }
        ]
      }
    ]
  });
  expect(doc.content[0]?.content).toEqual([
    {
      type: 'text',
      text: '<script>Xin chào</script>',
      marks: [{ type: 'bold' }, { type: 'italic' }, { type: 'textStyle', attrs: { color: 'var(--faq-color-blue)' } }]
    },
    { type: 'text', text: 'BAS' },
    { type: 'hardBreak' }
  ]);
});

test('FAQ search matches Vietnamese questions and answer text without requiring accents', () => {
  const first = {
    ...newFaq(),
    question: 'Đăng nhập ở đâu?',
    answer: editorAnswer({
      type: 'doc',
      content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Mở trình duyệt của bạn.' }] }]
    })
  };
  const second = { ...newFaq(), question: 'Gửi ảnh', answer: first.answer };
  expect(filterFaqs([first, second], ' DANG NHAP ')).toEqual([first]);
  expect(filterFaqs([first, second], 'trinh duyet')).toEqual([first, second]);
  expect(filterFaqs([first, second], 'không có')).toEqual([]);
  expect(filterFaqs([first, second], '   ')).toEqual([first, second]);
});
