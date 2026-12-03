import { useEffect, useState } from 'react';

export function useSeasonalEffects(active: boolean) {
  const [paused, setPaused] = useState(true);

  useEffect(() => {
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
    update();

    return () => {
      observer.disconnect();
      document.removeEventListener('focusin', update);
      document.removeEventListener('focusout', update);
      document.removeEventListener('visibilitychange', update);
      motion.removeEventListener('change', update);
    };
  }, [active]);

  return { paused };
}
