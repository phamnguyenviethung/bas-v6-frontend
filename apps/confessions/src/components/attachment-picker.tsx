import { useRef } from 'react';
import { IconCheck, IconFile, IconLoader2, IconPhotoPlus, IconX } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import type { useAttachments } from '../hooks/use-attachments';
import { formatBytes } from '../lib/media';

type Props = { attachments: ReturnType<typeof useAttachments>; disabled: boolean };
export function AttachmentPicker({ attachments, disabled }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const checking = attachments.items.some((item) => item.status === 'checking');
  return (
    <div className='attachment-picker' role='group' aria-labelledby='attachment-label'>
      <div className='attachment-toolbar'>
        <Button
          variant='outline'
          type='button'
          className='h-11 rounded-full px-4'
          disabled={disabled || checking || attachments.items.length >= 10}
          onClick={() => input.current?.click()}
        >
          <IconPhotoPlus data-icon='inline-start' aria-hidden='true' />
          <span id='attachment-label'>Thêm ảnh / video</span>
        </Button>
        <span className='attachment-count'>{attachments.items.length} / 10 tệp</span>
      </div>
      <input
        ref={input}
        className='sr-only'
        type='file'
        accept='image/*,video/*'
        multiple
        aria-label='Chọn ảnh hoặc video đính kèm'
        aria-describedby='attachment-help'
        disabled={disabled || checking}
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
        <ul className='attachment-list' aria-label='Tệp đính kèm'>
          {attachments.items.map((item) => (
            <li
              className='attachment-item'
              key={item.id}
              data-invalid={item.status === 'invalid' || item.status === 'error'}
            >
              <div className='attachment-preview'>
                {item.status === 'invalid' ? (
                  <IconFile aria-hidden='true' />
                ) : item.type === 'image' ? (
                  <img src={item.preview} alt={`Ảnh đính kèm: ${item.file.name}`} />
                ) : (
                  <video
                    src={item.preview}
                    controls
                    preload='metadata'
                    playsInline
                    aria-label={`Video đính kèm: ${item.file.name}`}
                  />
                )}
              </div>
              <div className='attachment-info'>
                <p className='attachment-name' title={item.file.name}>
                  {item.file.name}
                </p>
                <p>
                  {formatBytes(item.file.size)}
                  {item.type === 'video' ? ' · Video' : ' · Ảnh'}
                </p>
                {item.status === 'checking' && (
                  <p className='attachment-status'>
                    <IconLoader2 className='loading-icon' size={14} aria-hidden='true' />
                    Đang kiểm tra tệp…
                  </p>
                )}
                {item.status === 'uploading' && (
                  <div
                    role='progressbar'
                    aria-label={`Tải lên ${item.file.name}`}
                    aria-valuenow={item.progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className='upload-progress'
                  >
                    <span style={{ transform: `scaleX(${item.progress / 100})` }} />
                  </div>
                )}
                {item.status === 'uploaded' && (
                  <p className='attachment-status'>
                    <IconCheck size={14} aria-hidden='true' />
                    Đã tải lên
                  </p>
                )}
                {item.error && (
                  <p role='alert' className='attachment-error'>
                    {item.error}
                  </p>
                )}
              </div>
              <Button
                size='icon'
                variant='ghost'
                className='size-11 shrink-0 rounded-full'
                type='button'
                disabled={disabled}
                aria-label={`Bỏ tệp ${item.file.name}`}
                onClick={() => attachments.remove(item.id)}
              >
                <IconX aria-hidden='true' />
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
