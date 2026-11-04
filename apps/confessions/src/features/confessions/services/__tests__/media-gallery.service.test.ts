import { expect, test } from 'bun:test';
import type { Attachment, ConfessionMediaItem, GalleryMedia } from '../../types';
import {
  adjacentMediaId,
  attachmentGalleryItems,
  confessionGalleryItems,
  previewableMedia
} from '../media-gallery.service';

test('gallery navigation follows mixed media order and stops at its boundaries', () => {
  const items: GalleryMedia[] = [
    { id: 'image', src: 'image.png', title: 'Image', type: 'image', sizeLabel: '1 KB' },
    { id: 'invalid', src: 'invalid', title: 'Invalid', type: 'image', sizeLabel: '1 KB', status: 'invalid' },
    { id: 'video', src: 'video.mp4', title: 'Video', type: 'video', sizeLabel: '2 MB' },
    { id: 'checking', src: 'pending', title: 'Pending', type: 'image', sizeLabel: '1 KB', status: 'checking' }
  ];
  const available = previewableMedia(items);
  expect(available.map((item) => item.id)).toEqual(['image', 'video']);
  expect(adjacentMediaId(available, 'image', -1)).toBe('image');
  expect(adjacentMediaId(available, 'image', 1)).toBe('video');
  expect(adjacentMediaId(available, 'video', -1)).toBe('image');
  expect(adjacentMediaId(available, 'video', 1)).toBe('video');
  expect(adjacentMediaId(available, 'removed', 1)).toBeUndefined();
  expect(adjacentMediaId([], undefined, 1)).toBeUndefined();
});

test('attachment presentation preserves size, progress and file errors', () => {
  const item = {
    id: 'file',
    file: new File(['test'], 'photo.png', { type: 'image/png' }),
    type: 'image',
    preview: 'blob:local',
    status: 'error',
    progress: 50,
    error: 'Try again'
  } satisfies Attachment;
  expect(attachmentGalleryItems([item])[0]).toEqual({
    id: 'file',
    src: 'blob:local',
    title: 'photo.png',
    type: 'image',
    sizeLabel: '1 KB',
    status: 'error',
    progress: 50,
    error: 'Try again'
  });
});

test('saved media are ordered by position, without inventing missing sizes', () => {
  const media = [
    { id: 'later', url: 'later.mp4', type: 'video', position: 1, bytes: null },
    { id: 'first', url: 'first.png', type: 'image', position: 0, bytes: 1024 }
  ] as ConfessionMediaItem[];
  const items = confessionGalleryItems(media);
  expect(items.map((item) => item.id)).toEqual(['first', 'later']);
  expect(items[0].sizeLabel).toBe('1 KB');
  expect(items[1].sizeLabel).toBe('Chưa rõ dung lượng');
  expect(media[0].id).toBe('later');
});
