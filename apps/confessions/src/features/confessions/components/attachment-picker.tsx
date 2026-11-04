import { useRef } from 'react';
import { IconPhotoPlus } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import type { AttachmentsViewModel } from '../types';
import { MediaGallery } from './media-gallery';

type Props = { attachments: AttachmentsViewModel; disabled: boolean };
export function AttachmentPicker({ attachments, disabled }: Props) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <div className='attachment-picker' role='group' aria-labelledby='attachment-label'>
      <div className='attachment-toolbar'>
        <Button
          variant='outline'
          type='button'
          className='h-11 rounded-full px-4'
          disabled={disabled || !attachments.canAdd}
          onClick={() => input.current?.click()}
        >
          <IconPhotoPlus data-icon='inline-start' aria-hidden='true' />
          <span id='attachment-label'>Thêm ảnh / video</span>
        </Button>
        <span className='attachment-count'>
          {attachments.items.length} / {attachments.limit} tệp
        </span>
      </div>
      <input
        ref={input}
        className='sr-only'
        type='file'
        accept='image/*,video/*'
        multiple
        aria-label='Chọn ảnh hoặc video đính kèm'
        aria-describedby='attachment-help'
        disabled={disabled || attachments.isChecking}
        onChange={(event) => {
          const files = Array.from(event.target.files ?? []);
          event.target.value = '';
          void attachments.add(files);
        }}
      />
      <p id='attachment-help' className='attachment-help'>
        Ảnh ≤ 10 MB · Video ≤ 100 MB, tối đa 60 giây.
      </p>
      {attachments.selectionError && (
        <p className='attachment-error' role='alert'>
          {attachments.selectionError}
        </p>
      )}
      {attachments.items.length > 0 && (
        <MediaGallery items={attachments.galleryItems} onRemove={attachments.remove} disabled={disabled} />
      )}
    </div>
  );
}
