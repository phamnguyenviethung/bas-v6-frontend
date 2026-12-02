import type { ReactNode } from 'react';
import { useAiHighlight } from '../hooks/use-ai-highlight';
import { AiHighlightButton, AiHighlightNotice } from './ai-highlight-controls';
import { HighlightedContent } from './highlighted-content';
import type { AiHighlightResult } from '../types';

export function DetailContent({
  id,
  content,
  saved,
  leading,
  notice
}: {
  id: string;
  content: string;
  saved?: AiHighlightResult | null;
  leading?: ReactNode;
  notice?: ReactNode;
}) {
  const ai = useAiHighlight(id, saved);
  return (
    <div className='detail-content-block'>
      <div className='detail-content-toolbar'>
        {leading && <div className='detail-content-leading'>{leading}</div>}
        <div className='detail-ai-toolbar'>
          <AiHighlightButton model={ai} />
        </div>
      </div>
      {notice}
      <AiHighlightNotice model={ai} />
      <div className='detail-reading-surface'>
        <HighlightedContent
          content={content}
          highlights={ai.visible ? ai.result?.highlights : undefined}
          className='detail-content-text'
        />
      </div>
    </div>
  );
}
