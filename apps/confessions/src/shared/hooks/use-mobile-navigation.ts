import { useEffect, useRef, useState } from 'react';

export function useMobileNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuTrigger = useRef<HTMLButtonElement>(null);
  const interactedOutside = useRef(false);
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 851px)');
    const close = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    desktop.addEventListener('change', close);
    return () => desktop.removeEventListener('change', close);
  }, []);
  function changeMenuOpen(open: boolean) {
    if (open) interactedOutside.current = false;
    setMenuOpen(open);
  }
  function restoreTriggerFocus(event: Event) {
    event.preventDefault();
    // A sticky trigger must regain keyboard focus without returning to its original document position.
    if (!interactedOutside.current) menuTrigger.current?.focus({ preventScroll: true });
  }
  return {
    menuOpen,
    menuTrigger,
    changeMenuOpen,
    restoreTriggerFocus,
    closeMenu: () => setMenuOpen(false),
    markOutsideInteraction: () => {
      interactedOutside.current = true;
    }
  };
}
