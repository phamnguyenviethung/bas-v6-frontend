import { useEffect, useRef, useState } from 'react';
export function useDashboardNavigation() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const query = window.matchMedia('(min-width: 901px)');
    const close = () => {
      if (query.matches) setOpen(false);
    };
    query.addEventListener('change', close);
    return () => query.removeEventListener('change', close);
  }, []);
  return {
    open,
    setOpen,
    trigger,
    close: () => setOpen(false),
    restoreFocus: (event: Event) => {
      event.preventDefault();
      if (trigger.current?.getClientRects().length) trigger.current.focus({ preventScroll: true });
    }
  };
}
