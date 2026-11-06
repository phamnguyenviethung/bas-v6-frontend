import { EditorContent } from '@tiptap/react';
import { IconBold, IconItalic, IconArrowBackUp, IconArrowForwardUp, IconClearFormatting } from '@tabler/icons-react';
import { basicTextColors, type BasicRichTextDocument } from '@bas/utils';
import { Button } from '@bas/ui/components/ui/button';
import { Toggle } from '@bas/ui/components/ui/toggle';
import { useFaqEditor } from '../hooks/use-faq-editor';
const colorNames = { red: 'Đỏ', orange: 'Cam', green: 'Xanh lá', blue: 'Xanh dương', purple: 'Tím' };
type Props = {
  value: BasicRichTextDocument;
  onChange: (value: BasicRichTextDocument) => void;
  disabled: boolean;
  id: string;
  error?: string;
};
export function FaqEditor({ value, onChange, disabled, id, error }: Props) {
  const { editor, state } = useFaqEditor(value, onChange, disabled, id, Boolean(error));
  const unavailable = disabled || !editor;
  return (
    <div className='faq-editor' data-invalid={Boolean(error)}>
      <div className='faq-editor-toolbar' aria-label='Định dạng câu trả lời'>
        <Toggle
          disabled={unavailable}
          pressed={state?.bold ?? false}
          onPressedChange={() => editor?.chain().focus().toggleBold().run()}
          aria-label='In đậm'
          title='In đậm (Ctrl/⌘ B)'
        >
          <IconBold aria-hidden='true' />
        </Toggle>
        <Toggle
          disabled={unavailable}
          pressed={state?.italic ?? false}
          onPressedChange={() => editor?.chain().focus().toggleItalic().run()}
          aria-label='In nghiêng'
          title='In nghiêng (Ctrl/⌘ I)'
        >
          <IconItalic aria-hidden='true' />
        </Toggle>
        <label className='sr-only' htmlFor={`${id}-color`}>
          Màu chữ
        </label>
        <select
          id={`${id}-color`}
          aria-label='Màu chữ'
          disabled={unavailable}
          value={state?.color ?? ''}
          onChange={(event) =>
            event.target.value
              ? editor?.chain().focus().setColor(event.target.value).run()
              : editor?.chain().focus().unsetColor().run()
          }
        >
          <option value=''>Màu mặc định</option>
          {basicTextColors.map((color) => (
            <option key={color} value={`var(--faq-color-${color})`}>
              {colorNames[color]}
            </option>
          ))}
        </select>
        <Button
          variant='ghost'
          size='icon'
          disabled={unavailable}
          onClick={() => editor?.chain().focus().unsetAllMarks().run()}
          aria-label='Xóa định dạng'
          title='Xóa định dạng'
        >
          <IconClearFormatting aria-hidden='true' />
        </Button>
        <Button
          variant='ghost'
          size='icon'
          disabled={unavailable || !state?.undo}
          onClick={() => editor?.chain().focus().undo().run()}
          aria-label='Hoàn tác'
          title='Hoàn tác'
        >
          <IconArrowBackUp aria-hidden='true' />
        </Button>
        <Button
          variant='ghost'
          size='icon'
          disabled={unavailable || !state?.redo}
          onClick={() => editor?.chain().focus().redo().run()}
          aria-label='Làm lại'
          title='Làm lại'
        >
          <IconArrowForwardUp aria-hidden='true' />
        </Button>
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}
