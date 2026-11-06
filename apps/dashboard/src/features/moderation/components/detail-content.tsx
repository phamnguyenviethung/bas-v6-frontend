import { useAiHighlight } from '../hooks/use-ai-highlight';
import { AiHighlightButton, AiHighlightNotice } from './ai-highlight-controls';
import { HighlightedContent } from './highlighted-content';

export function DetailContent({ id, content }: { id: string; content: string }) {
  const ai = useAiHighlight(id);
  return (
    <>
      <div>
        <AiHighlightButton model={ai} />
      </div>
      <AiHighlightNotice model={ai} />
      <HighlightedContent content={content} highlights={ai.result?.highlights} className='detail-content' />
    </>
  );
}
