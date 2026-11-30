import { IconEye, IconEyeOff, IconNotes, IconRefresh, IconSparkles } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import type { AiHighlightModel } from '../types';

export function AiHighlightButton({ model, label = 'AI highlight' }: { model: AiHighlightModel; label?: string }) {
  if (!model.result && !model.canRun) return null;
  if (!model.result)
    return (
      <Button variant='ghost' size='sm' onClick={model.run} disabled={model.pending}>
        <IconSparkles data-icon='inline-start' aria-hidden='true' />
        {model.pending ? 'AI đang đọc…' : label}
      </Button>
    );
  return (
    <>
      <Button variant='ghost' size='sm' onClick={model.toggle}>
        {model.visible ? (
          <IconEyeOff data-icon='inline-start' aria-hidden='true' />
        ) : (
          <IconEye data-icon='inline-start' aria-hidden='true' />
        )}
        {model.visible ? 'Ẩn highlight' : 'Hiện highlight'}
      </Button>
      {model.canRun && (
        <Button
          variant='ghost'
          size='sm'
          onClick={model.run}
          disabled={model.pending}
          title='Tạo lại và ghi đè kết quả'
        >
          <IconRefresh className={model.pending ? 'spin' : undefined} data-icon='inline-start' aria-hidden='true' />
          {model.pending ? 'AI đang đọc…' : 'Tạo lại'}
        </Button>
      )}
    </>
  );
}

export function AiHighlightNotice({ model }: { model: AiHighlightModel }) {
  if (model.error)
    return (
      <p role='alert' className='ai-highlight-error'>
        {model.error}
      </p>
    );
  if (!model.result || !model.visible) return null;
  const { summary, highlights } = model.result;
  return (
    <aside className='ai-summary' aria-label='Tóm tắt'>
      <strong>
        <IconNotes aria-hidden='true' />
        Tóm tắt
      </strong>
      <p>{summary || 'AI không tạo được tóm tắt cho bài này.'}</p>
      {highlights.length === 0 && <small>Không có đoạn nào cần chú ý.</small>}
      {model.updatedLabel && <small className='ai-summary-meta'>Cập nhật bởi {model.updatedLabel}</small>}
    </aside>
  );
}
