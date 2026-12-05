import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { AppearanceTarget } from '../types';

/** Scales the fixed-size preview canvas to the width of its container. */
export function usePreviewFrame(target: AppearanceTarget, mobile: boolean, mounted: boolean, height?: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [frameWidth, setFrameWidth] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setFrameWidth(entry.contentRect.width);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [mounted]);

  const previewWidth = mobile ? 390 : 1104;
  const scale = Math.min(1, frameWidth / previewWidth || 1);
  const previewHeight = height ?? (target === 'dashboard' ? 620 : 740);
  const style = {
    '--preview-width': `${previewWidth}px`,
    '--preview-scale': scale,
    '--preview-height': `${previewHeight / scale}px`,
    '--preview-viewport-height': `${previewHeight}px`
  } as CSSProperties;
  return { ref, style };
}
