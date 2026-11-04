import { useState } from 'react';
import type { Confession } from '../types';
import { presentConfession } from '../services/confession-presentation.service';
import { confessionGalleryItems } from '../services/media-gallery.service';

export function useConfessionCard(confession: Confession) {
  const [expanded, setExpanded] = useState(false);
  return {
    ...presentConfession(confession),
    media: confessionGalleryItems(confession.media),
    expanded,
    toggleExpanded: () => setExpanded((value) => !value)
  };
}
