import { formatBytes } from '@bas/utils';
import type { Attachment, ConfessionMediaItem, GalleryMedia } from '../types';

export function attachmentGalleryItems(items: Attachment[]): GalleryMedia[] {
  return items.map((item) => ({
    id: item.id,
    src: item.preview,
    title: item.file.name,
    type: item.type,
    sizeLabel: formatBytes(item.file.size),
    status: item.status,
    progress: item.progress,
    error: item.error
  }));
}

export function confessionGalleryItems(items: ConfessionMediaItem[]): GalleryMedia[] {
  return [...items]
    .sort((a, b) => a.position - b.position)
    .map((item, index) => ({
      id: item.id,
      src: item.url,
      title: `${item.type === 'video' ? 'Video' : 'Ảnh'} ${index + 1}`,
      type: item.type,
      sizeLabel: item.bytes == null ? 'Chưa rõ dung lượng' : formatBytes(item.bytes)
    }));
}

export function previewableMedia(items: GalleryMedia[]) {
  return items.filter((item) => item.status !== 'invalid' && item.status !== 'checking');
}

export { adjacentItemId as adjacentMediaId } from '@bas/utils';
