import { IconNotes, IconSparkles, IconX } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import type { AiHighlightModel } from '../types';

export function AiHighlightButton({ model, label = 'AI highlight' }: { model: AiHighlightModel; label?: string }) {
  return model.result ? (
    <Button variant='ghost' size='sm' onClick={model.clear}>
      <IconX data-icon='inline-start' aria-hidden='true' />
      Tắt highlight
    </Button>
  ) : (
    <Button variant='ghost' size='sm' onClick={model.run} disabled={model.pending}>
      <IconSparkles data-icon='inline-start' aria-hidden='true' />
      {model.pending ? 'AI đang đọc…' : label}
    </Button>
  );
}

export function AiHighlightNotice({ model }: { model: AiHighlightModel }) {
  if (model.error)
    return (
      <p role='alert' className='ai-highlight-error'>
        {model.error}
      </p>
    );
  if (!model.result) return null;
  const { summary, highlights } = model.result;
  return (
    <aside className='ai-summary' aria-label='Tóm tắt'>
      <strong>
        <IconNotes aria-hidden='true' />
        Tóm tắt
      </strong>
      <p>{summary || 'AI không tạo được tóm tắt cho bài này.'}</p>
      {highlights.length === 0 && <small>Không có đoạn nào cần chú ý.</small>}
    </aside>
  );
}
