import { useCallback, useEffect, useState } from 'react';
import { loadDashboardAppearance } from './appearance.service';
import {
  appearanceRefreshDelay,
  APPEARANCE_STORAGE_KEY,
  defaultAppearance,
  parseAppearance,
  readCachedAppearance,
  writeCachedAppearance,
  type DashboardAppearance
} from './types';

export function useDashboardAppearanceState() {
  const [current, setCurrent] = useState<DashboardAppearance>(defaultAppearance);

  const applyAppearance = useCallback((next: DashboardAppearance) => {
    setCurrent(next);
    writeCachedAppearance(next);
  }, []);

  useEffect(() => {
    const cached = readCachedAppearance();
    if (cached) setCurrent(cached);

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
      void loadDashboardAppearance(controller.signal)
        .then(({ appearance, activeUntil }) => {
          setCurrent(appearance);
          writeCachedAppearance(appearance);
          schedule(activeUntil);
        })
        .catch(() => schedule(null))
        .finally(() => {
          refreshing = false;
        });
    }

    const syncStorage = (event: StorageEvent) => {
      if (event.key !== APPEARANCE_STORAGE_KEY || !event.newValue) return;
      try {
        setCurrent(parseAppearance(JSON.parse(event.newValue)));
      } catch {
        // Ignore malformed cross-tab data.
      }
    };

    refresh();
    window.addEventListener('focus', refresh);
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('storage', syncStorage);

    return () => {
      controller.abort();
      clearTimeout(timer);
      window.removeEventListener('focus', refresh);
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('storage', syncStorage);
    };
  }, []);

  return { appearance: current, applyAppearance };
}
