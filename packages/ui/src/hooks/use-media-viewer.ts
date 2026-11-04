import type { MediaPreviewItem } from '@bas/utils';
export type { MediaPreviewItem } from '@bas/utils';
export type MediaViewerModel = {
  current?: MediaPreviewItem;
  position: number;
  total: number;
  hasPrevious: boolean;
  hasNext: boolean;
  openItem: (id: string, trigger: HTMLButtonElement) => void;
  changeOpen: (open: boolean) => void;
  previous: () => void;
  next: () => void;
  handleKeyDown: (event: { key: string; target: EventTarget | null; preventDefault: () => void }) => void;
  restoreFocus: (event: Event) => void;
};
import { useRef, useState } from 'react';

import { adjacentItemId } from '@bas/utils';

export function useMediaViewer(items: MediaPreviewItem[]): MediaViewerModel {
  const [activeId, setActiveId] = useState<string>();
  const trigger = useRef<HTMLButtonElement | null>(null);
  const available = items;
  const index = available.findIndex((item) => item.id === activeId);
  const current = available[index];
  function previous() {
    setActiveId((id) => adjacentItemId(available, id, -1));
  }
  function next() {
    setActiveId((id) => adjacentItemId(available, id, 1));
  }

  return {
    current,
    position: index + 1,
    total: available.length,
    hasPrevious: index > 0,
    hasNext: index >= 0 && index < available.length - 1,
    openItem: (id, button) => {
      trigger.current = button;
      setActiveId(id);
    },
    changeOpen: (open) => {
      if (!open) setActiveId(undefined);
    },
    previous,
    next,
    handleKeyDown: (event) => {
      // Keep native video seeking and form controls working inside the viewer.
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (['VIDEO', 'INPUT', 'TEXTAREA'].includes(target.tagName) || target.isContentEditable)
      )
        return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        previous();
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        next();
      }
    },
    restoreFocus: (event) => {
      event.preventDefault();
      if (trigger.current?.isConnected) trigger.current.focus({ preventScroll: true });
    }
  };
}
