import { useCallback, useState } from 'react';

export interface OverlayState {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  setOpen: (open: boolean) => void;
}

export function useOverlayState(defaultOpen = false): OverlayState {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  return { isOpen, open, close, setOpen: setIsOpen };
}
