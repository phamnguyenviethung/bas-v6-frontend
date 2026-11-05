import { useEffect, useState } from 'react';
const key = 'bas-confessions-effects';
export function useSeasonalEffects(preview: boolean, active: boolean) {
  const [enabled, setEnabled] = useState(true);
  const [paused, setPaused] = useState(true);
  useEffect(() => {
    if (!preview) {
      try {
        setEnabled(localStorage.getItem(key) !== 'off');
      } catch {}
    }
    if (!active) {
      setPaused(true);
      return;
    }
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () =>
      setPaused(
        document.hidden ||
          motion.matches ||
          Boolean(
            document.querySelector(
              '[data-state="open"][role="dialog"], [data-state="open"][role="menu"], [data-state="open"][data-slot="popover-content"], form[aria-busy="true"]'
            ) || document.activeElement?.matches('input, textarea, [contenteditable="true"]')
          )
      );
    const observer = new MutationObserver(update);
    observer.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ['aria-busy', 'data-state'],
      childList: true
    });
    document.addEventListener('focusin', update);
    document.addEventListener('focusout', update);
    document.addEventListener('visibilitychange', update);
    motion.addEventListener('change', update);
    const sync = (event: StorageEvent) => {
      if (event.key === key) setEnabled(event.newValue !== 'off');
    };
    if (!preview) window.addEventListener('storage', sync);
    update();
    return () => {
      observer.disconnect();
      document.removeEventListener('focusin', update);
      document.removeEventListener('focusout', update);
      document.removeEventListener('visibilitychange', update);
      motion.removeEventListener('change', update);
      window.removeEventListener('storage', sync);
    };
  }, [preview, active]);
  return {
    enabled,
    paused,
    toggle: () =>
      setEnabled((value) => {
        if (!preview) {
          try {
            localStorage.setItem(key, value ? 'off' : 'on');
          } catch {}
        }
        return !value;
      })
  };
}
