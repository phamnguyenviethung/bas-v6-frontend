import { useCallback, useEffect, useState } from 'react';
import { loadDashboardAppearance } from './appearance.service';
import {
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

    const refresh = () => {
      if (document.hidden || refreshing) return;
      refreshing = true;
      void loadDashboardAppearance(controller.signal)
        .then((next) => {
          setCurrent(next);
          writeCachedAppearance(next);
        })
        .catch(() => {})
        .finally(() => {
          refreshing = false;
        });
    };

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
      window.removeEventListener('focus', refresh);
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('storage', syncStorage);
    };
  }, []);

  return { appearance: current, applyAppearance };
}
