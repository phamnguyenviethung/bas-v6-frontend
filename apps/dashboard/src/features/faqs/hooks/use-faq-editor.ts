import { useEffect } from 'react';
import { useEditor, useEditorState } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { TextStyle, Color } from '@tiptap/extension-text-style';
import { isBasicTextColor, type BasicRichTextDocument } from '@bas/utils';
import { editorAnswer } from '../services/faq.service';

const FaqColor = Color.extend({
  addGlobalAttributes() {
    return [
      {
        types: ['textStyle'],
        attributes: {
          color: {
            default: null,
            parseHTML: (element: HTMLElement) => (isBasicTextColor(element.style.color) ? element.style.color : null),
            renderHTML: (attributes: Record<string, unknown>) =>
              isBasicTextColor(attributes.color) ? { style: `color: ${attributes.color}` } : {}
          }
        }
      }
    ];
  }
});
export function useFaqEditor(
  value: BasicRichTextDocument,
  onChange: (value: BasicRichTextDocument) => void,
  disabled: boolean,
  id: string,
  invalid: boolean
) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        blockquote: false,
        bulletList: false,
        code: false,
        codeBlock: false,
        heading: false,
        horizontalRule: false,
        orderedList: false,
        listItem: false,
        listKeymap: false,
        strike: false,
        underline: false,
        link: false,
        trailingNode: false
      }),
      TextStyle,
      FaqColor
    ],
    content: value,
    editable: !disabled,
    editorProps: {
      attributes: {
        id,
        role: 'textbox',
        'aria-multiline': 'true',
        'aria-labelledby': `${id}-label`,
        'aria-invalid': String(invalid),
        'aria-describedby': invalid ? `${id}-error` : `${id}-hint`
      }
    },
    onUpdate: ({ editor: current }) => onChange(editorAnswer(current.getJSON()))
  });
  useEffect(() => {
    editor?.setEditable(!disabled, false);
  }, [editor, disabled]);
  useEffect(() => {
    if (editor && JSON.stringify(editorAnswer(editor.getJSON())) !== JSON.stringify(value))
      editor.commands.setContent(value, { emitUpdate: false });
  }, [editor, value]);
  useEffect(() => {
    editor?.setOptions({
      editorProps: {
        attributes: {
          id,
          role: 'textbox',
          'aria-multiline': 'true',
          'aria-labelledby': `${id}-label`,
          'aria-invalid': String(invalid),
          'aria-describedby': invalid ? `${id}-error` : `${id}-hint`
        }
      }
    });
  }, [editor, id, invalid]);
  const state = useEditorState({
    editor,
    selector: ({ editor: current }) => ({
      bold: current?.isActive('bold') ?? false,
      italic: current?.isActive('italic') ?? false,
      color: current?.getAttributes('textStyle').color ?? '',
      undo: current?.can().undo() ?? false,
      redo: current?.can().redo() ?? false
    })
  });
  return { editor, state };
}
