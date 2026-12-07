import { useEffect, useState } from 'react';
import { useLocation } from '@tanstack/react-router';
import { loadPublicAppearance } from './appearance.service';
import { appearanceRefreshDelay, defaultAppearance, type SiteAppearance } from './types';
export function useAppearance(initial: SiteAppearance | null, preview: boolean) {
  const pathname = useLocation({ select: (location) => location.pathname });
  const [current, setCurrent] = useState(initial ?? defaultAppearance);
  useEffect(() => {
    if (initial) setCurrent(initial);
  }, [initial]);
  useEffect(() => {
    if (preview) return;
    const controller = new AbortController();
    let refreshing = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const schedule = (activeUntil: string | null) => {
      clearTimeout(timer);
      timer = setTimeout(refresh, appearanceRefreshDelay(activeUntil));
    };
    function refresh() {
      if (document.hidden || refreshing) return;
      refreshing = true;
      void loadPublicAppearance(controller.signal)
        .then(({ appearance, activeUntil }) => {
          setCurrent(appearance);
          schedule(activeUntil);
        })
        .catch(() => schedule(null))
        .finally(() => {
          refreshing = false;
        });
    }
    refresh();
    window.addEventListener('focus', refresh);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      controller.abort();
      clearTimeout(timer);
      window.removeEventListener('focus', refresh);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [pathname, preview]);
  return preview ? (initial ?? defaultAppearance) : current;
}
