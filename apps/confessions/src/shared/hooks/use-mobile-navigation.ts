import { useEffect, useRef, useState } from 'react';
import { useLocation } from '@tanstack/react-router';

export function useMobileNavigation() {
  const isHome = useLocation({ select: (location) => location.pathname === '/' });
  const isFaq = useLocation({ select: (location) => location.hash === 'faq' });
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
    isHome,
    // The home page defaults to the composer unless its FAQ anchor is selected.
    shareActiveOptions: { exact: true, includeHash: isFaq, includeSearch: false },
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
