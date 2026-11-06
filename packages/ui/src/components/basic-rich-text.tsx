import type { ReactNode } from 'react';
import { isBasicRichTextDocument, isBasicTextColor, type BasicRichTextDocument } from '@bas/utils';

export function BasicRichText({ document }: { document: BasicRichTextDocument }) {
  if (!isBasicRichTextDocument(document)) return null;
  return (
    <div className='basic-rich-text'>
      {document.content.map((paragraph, index) => (
        <p key={index}>
          {(paragraph.content ?? []).map((node, i) => {
            if (node.type === 'hardBreak') return <br key={i} />;
            let text: ReactNode = node.text;
            for (const mark of node.marks ?? []) {
              if (mark.type === 'bold') text = <strong>{text}</strong>;
              if (mark.type === 'italic') text = <em>{text}</em>;
              if (mark.type === 'textStyle' && isBasicTextColor(mark.attrs.color))
                text = <span style={{ color: mark.attrs.color }}>{text}</span>;
            }
            return <span key={i}>{text}</span>;
          })}
        </p>
      ))}
    </div>
  );
}
