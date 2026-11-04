import { IconChevronLeft, IconChevronRight, IconX } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from '@bas/ui/components/ui/dialog';
import type { MediaViewerModel } from '../hooks/use-media-viewer';

export function MediaLightbox({ viewer }: { viewer: MediaViewerModel }) {
  const item = viewer.current;
  return (
    <Dialog open={Boolean(item)} onOpenChange={viewer.changeOpen}>
      <DialogContent
        className='media-lightbox'
        showCloseButton={false}
        onKeyDown={viewer.handleKeyDown}
        onCloseAutoFocus={viewer.restoreFocus}
      >
        <DialogHeader className='media-lightbox-header'>
          <div>
            <DialogTitle>{item?.title ?? 'Xem tệp đính kèm'}</DialogTitle>
            <DialogDescription>
              {item?.type === 'video' ? 'Video' : 'Ảnh'} · {item?.sizeLabel}
            </DialogDescription>
          </div>
          <DialogClose asChild>
            <Button variant='ghost' size='icon' className='size-11 rounded-full' aria-label='Đóng xem trước'>
              <IconX aria-hidden='true' />
            </Button>
          </DialogClose>
        </DialogHeader>
        <div className='media-lightbox-stage'>
          {item?.type === 'video' ? (
            <video key={item.id} src={item.src} controls playsInline preload='metadata' aria-label={item.title} />
          ) : item ? (
            <img key={item.id} src={item.src} alt={item.title} />
          ) : null}
        </div>
        <div className='media-lightbox-controls'>
          <Button
            type='button'
            variant='ghost'
            className='h-11 rounded-full'
            aria-label='Tệp trước'
            aria-disabled={!viewer.hasPrevious}
            onClick={viewer.previous}
          >
            <IconChevronLeft data-icon='inline-start' aria-hidden='true' />
            Trước
          </Button>
          <span role='status' aria-live='polite'>
            {viewer.position} / {viewer.total}
          </span>
          <Button
            type='button'
            variant='ghost'
            className='h-11 rounded-full'
            aria-label='Tệp sau'
            aria-disabled={!viewer.hasNext}
            onClick={viewer.next}
          >
            Sau
            <IconChevronRight data-icon='inline-end' aria-hidden='true' />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
