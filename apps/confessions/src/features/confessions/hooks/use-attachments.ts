import { useEffect, useRef, useState } from 'react';
import { MAX_MEDIA } from '../constants';
import type { Attachment } from '../types';
import { validateAttachment } from '../services/attachment-validation.service';
import { attachmentGalleryItems } from '../services/media-gallery.service';

export function useAttachments() {
  const [items, setItems] = useState<Attachment[]>([]);
  const [selectionError, setSelectionError] = useState('');
  const previews = useRef(new Set<string>());
  useEffect(
    () => () => {
      for (const url of previews.current) URL.revokeObjectURL(url);
    },
    []
  );

  function update(id: string, patch: Partial<Attachment>) {
    setItems((previous) => previous.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  }
  async function add(files: File[]) {
    setSelectionError('');
    if (items.length + files.length > MAX_MEDIA) {
      setSelectionError('Bạn chỉ có thể đính kèm tối đa 10 tệp.');
      return;
    }
    const additions: Attachment[] = files.map((file) => {
      const preview = URL.createObjectURL(file);
      previews.current.add(preview);
      return {
        id: crypto.randomUUID(),
        file,
        preview,
        type: file.type.startsWith('video/') ? 'video' : 'image',
        status: 'checking',
        progress: 0
      };
    });
    setItems((previous) => [...previous, ...additions]);
    await Promise.all(
      additions.map(async (item) => {
        const error = await validateAttachment(item);
        update(item.id, { status: error ? 'invalid' : 'ready', error });
      })
    );
  }
  function remove(id: string) {
    const item = items.find((value) => value.id === id);
    if (item) {
      URL.revokeObjectURL(item.preview);
      previews.current.delete(item.preview);
    }
    setItems((previous) => previous.filter((value) => value.id !== id));
    setSelectionError('');
  }
  function clear() {
    for (const url of previews.current) URL.revokeObjectURL(url);
    previews.current.clear();
    setItems([]);
    setSelectionError('');
  }
  function invalidateUploads() {
    setItems((previous) =>
      previous.map((item) => (item.asset ? { ...item, asset: undefined, status: 'ready', progress: 0 } : item))
    );
  }
  const isChecking = items.some((item) => item.status === 'checking');
  const hasInvalidFiles = items.some((item) => item.status === 'invalid');
  return {
    items,
    galleryItems: attachmentGalleryItems(items),
    selectionError,
    isChecking,
    hasInvalidFiles,
    canAdd: !isChecking && items.length < MAX_MEDIA,
    limit: MAX_MEDIA,
    add,
    remove,
    clear,
    update,
    invalidateUploads
  };
}
