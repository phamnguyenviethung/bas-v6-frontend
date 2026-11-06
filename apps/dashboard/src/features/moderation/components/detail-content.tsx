import { useAiHighlight } from '../hooks/use-ai-highlight';
import { AiHighlightButton, AiHighlightNotice } from './ai-highlight-controls';
import { HighlightedContent } from './highlighted-content';
import type { AiHighlightResult } from '../types';

export function DetailContent({
  id,
  content,
  saved
}: {
  id: string;
  content: string;
  saved?: AiHighlightResult | null;
}) {
  const ai = useAiHighlight(id, saved);
  return (
    <>
      <div>
        <AiHighlightButton model={ai} />
      </div>
      <AiHighlightNotice model={ai} />
      <HighlightedContent
        content={content}
        highlights={ai.visible ? ai.result?.highlights : undefined}
        className='detail-content'
      />
    </>
  );
}
