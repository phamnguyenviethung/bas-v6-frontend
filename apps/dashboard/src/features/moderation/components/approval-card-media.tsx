import { IconPlayerPlayFilled } from '@tabler/icons-react';
import type { MediaPreviewItem } from '@bas/utils';
import type { MediaViewerModel } from '@bas/ui/hooks/use-media-viewer';

const THUMBNAIL_LIMIT = 4;
export function ApprovalCardMedia({ items, viewer }: { items: MediaPreviewItem[]; viewer: MediaViewerModel }) {
  if (!items.length) return null;
  return (
    <ul className='approval-card-media' aria-label={`${items.length} tệp đính kèm confession`}>
      {items.slice(0, THUMBNAIL_LIMIT).map((item, index) => {
        const remaining = index === THUMBNAIL_LIMIT - 1 ? items.length - THUMBNAIL_LIMIT : 0;
        return (
          <li key={item.id}>
            <button
              type='button'
              className='approval-media-preview'
              aria-label={`Xem ${item.title}${remaining > 0 ? ` và ${remaining} tệp khác` : ''}`}
              onClick={(event) => viewer.openItem(item.id, event.currentTarget)}
            >
              {item.type === 'image' ? (
                <img src={item.src} alt={item.title} loading='lazy' decoding='async' />
              ) : (
                <>
                  <video src={item.src} muted playsInline preload='metadata' aria-hidden='true' tabIndex={-1} />
                  <span className='approval-media-play'>
                    <IconPlayerPlayFilled aria-hidden='true' />
                  </span>
                </>
              )}
              {remaining > 0 && <span className='approval-media-more'>+{remaining}</span>}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
