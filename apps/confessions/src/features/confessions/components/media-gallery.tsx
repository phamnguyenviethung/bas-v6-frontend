import { lazy, Suspense, useEffect, useState } from 'react';
import {
  IconCheck,
  IconFile,
  IconLoader2,
  IconMovie,
  IconPhoto,
  IconPlayerPlayFilled,
  IconX
} from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import type { GalleryMedia } from '../types';
import { useMediaGallery } from '../hooks/use-media-gallery';

const MediaLightbox = lazy(() => import('./media-lightbox').then((module) => ({ default: module.MediaLightbox })));

type Props = { items: GalleryMedia[]; onRemove?: (id: string) => void; disabled?: boolean };

export function MediaGallery({ items, onRemove, disabled = false }: Props) {
  const viewer = useMediaGallery(items);
  const [lightboxMounted, setLightboxMounted] = useState(false);

  useEffect(() => {
    if (viewer.current) setLightboxMounted(true);
  }, [viewer.current]);

  return (
    <>
      <ul className='media-grid' aria-label='Tệp đính kèm'>
        {items.map((item) => (
          <li className='media-grid-item' key={item.id} data-invalid={Boolean(item.error)}>
            <button
              type='button'
              className='media-grid-preview'
              aria-label={`Xem ${item.title}`}
              disabled={item.status === 'invalid' || item.status === 'checking'}
              onClick={(event) => viewer.openItem(item.id, event.currentTarget)}
            >
              {item.status === 'invalid' ? (
                <IconFile className='media-grid-placeholder' aria-hidden='true' />
              ) : item.type === 'image' ? (
                <img src={item.src} alt={item.title} loading='lazy' />
              ) : (
                <>
                  <video src={item.src} muted playsInline preload='metadata' aria-hidden='true' />
                  <IconPlayerPlayFilled className='media-grid-play' aria-hidden='true' />
                </>
              )}
            </button>
            {onRemove && (
              <Button
                type='button'
                size='icon'
                variant='secondary'
                className='media-grid-remove'
                disabled={disabled}
                onClick={() => onRemove(item.id)}
                aria-label={`Bỏ tệp ${item.title}`}
              >
                <IconX aria-hidden='true' />
              </Button>
            )}
            <div className='media-grid-details'>
              <p className='media-grid-name' title={item.title}>
                {item.title}
              </p>
              <p className='media-grid-meta'>
                {item.type === 'video' ? <IconMovie aria-hidden='true' /> : <IconPhoto aria-hidden='true' />}
                {item.type === 'video' ? 'Video' : 'Ảnh'} · {item.sizeLabel}
              </p>
              {item.status === 'checking' && (
                <p className='attachment-status'>
                  <IconLoader2 className='loading-icon' size={14} aria-hidden='true' />
                  Đang kiểm tra…
                </p>
              )}
              {item.status === 'uploaded' && (
                <p className='attachment-status'>
                  <IconCheck size={14} aria-hidden='true' />
                  Đã tải lên
                </p>
              )}
              {item.status === 'uploading' && (
                <div
                  className='upload-progress'
                  role='progressbar'
                  aria-label={`Tải lên ${item.title}`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={item.progress}
                >
                  <span style={{ transform: `scaleX(${(item.progress ?? 0) / 100})` }} />
                </div>
              )}
              {item.error && (
                <p className='attachment-error' role='alert'>
                  {item.error}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
      {lightboxMounted && (
        <Suspense fallback={null}>
          <MediaLightbox viewer={viewer} />
        </Suspense>
      )}
    </>
  );
}
