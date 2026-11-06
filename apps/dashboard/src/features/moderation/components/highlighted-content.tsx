import type { Ref } from 'react';
import { useHighlightedContent } from '../hooks/use-highlighted-content';
import type { AiHighlight } from '../types';

type Props = {
  content: string;
  highlights?: AiHighlight[];
  className: string;
  contentRef?: Ref<HTMLParagraphElement>;
};

const NO_HIGHLIGHTS: AiHighlight[] = [];

export function HighlightedContent({ content, highlights = NO_HIGHLIGHTS, className, contentRef }: Props) {
  const { root, segments } = useHighlightedContent(content, highlights);
  return (
    <p
      className={className}
      style={{ position: 'relative' }}
      ref={(node) => {
        root.current = node;
        if (typeof contentRef === 'function') contentRef(node);
        else if (contentRef) contentRef.current = node;
      }}
    >
      {segments.map((segment, index) =>
        segment.kind ? (
          <span key={index} data-highlight-kind={segment.kind} title={segment.title}>
            {segment.text}
          </span>
        ) : (
          segment.text
        )
      )}
    </p>
  );
}
