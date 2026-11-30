import { useEffect, useRef, useState } from 'react';
import { useCopyText } from '@bas/ui/hooks/use-copy-text';
import type { Confession } from '../types';
import { presentConfession } from '../services/confession-presentation.service';
import { confessionGalleryItems } from '../services/media-gallery.service';

export function useConfessionCard(confession: Confession) {
  const contentRef = useRef<HTMLParagraphElement>(null);
  const [overflows, setOverflows] = useState<boolean>();
  const presentation = presentConfession(confession);
  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    function measure() {
      if (!content) return;
      const lineHeight = parseFloat(getComputedStyle(content).lineHeight);
      setOverflows(content.scrollHeight > lineHeight * 7 + 1);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(content);
    measure();
    return () => observer.disconnect();
  }, [confession.content]);
  const clipboard = useCopyText(confession.id);
  const [expanded, setExpanded] = useState(false);
  return {
    ...presentation,
    contentRef,
    canExpand: overflows ?? presentation.canExpand,
    ...clipboard,
    media: confessionGalleryItems(confession.media),
    expanded,
    toggleExpanded: () => setExpanded((value) => !value)
  };
}
