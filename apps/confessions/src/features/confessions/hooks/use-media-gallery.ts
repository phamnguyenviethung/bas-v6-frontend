import { useMediaViewer } from '@bas/ui/hooks/use-media-viewer';
import type { GalleryMedia } from '../types';
import { previewableMedia } from '../services/media-gallery.service';

export function useMediaGallery(items: GalleryMedia[]) {
  return useMediaViewer(previewableMedia(items));
}
