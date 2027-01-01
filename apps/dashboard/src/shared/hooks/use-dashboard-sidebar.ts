import { useCallback, useEffect, useState } from 'react';
import {
  SIDEBAR_DESKTOP_MIN_WIDTH,
  SIDEBAR_WIDE_MIN_WIDTH,
  isApplePlatform,
  isEditableShortcutTarget,
  readStoredSidebarPreference,
  resolveSidebarCollapsed,
  writeStoredSidebarPreference,
  type SidebarPreference
} from '../services/sidebar-state';

let sessionCompactOverride: boolean | null = null;

function currentViewportState() {
  if (typeof window === 'undefined') {
    return {
      viewportWidth: SIDEBAR_WIDE_MIN_WIDTH,
      storedPreference: null as SidebarPreference | null
    };
  }
  return {
    viewportWidth: window.innerWidth,
    storedPreference: readStoredSidebarPreference()
  };
}

export function useDashboardSidebar() {
  const [storedPreference, setStoredPreference] = useState<SidebarPreference | null>(() =>
    typeof window === 'undefined' ? null : readStoredSidebarPreference()
  );
  const [compactOverride, setCompactOverride] = useState<boolean | null>(() => sessionCompactOverride);
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window === 'undefined' ? SIDEBAR_WIDE_MIN_WIDTH : window.innerWidth
  );
  const [ready, setReady] = useState(false);
  const [shortcutLabel, setShortcutLabel] = useState('Ctrl+B');

  const collapsed = resolveSidebarCollapsed({
    viewportWidth,
    storedPreference,
    compactOverride
  });

  useEffect(() => {
    setShortcutLabel(isApplePlatform() ? '⌘B' : 'Ctrl+B');
    const syncViewport = () => {
      const nextWidth = window.innerWidth;
      setViewportWidth(nextWidth);
      if (nextWidth >= SIDEBAR_WIDE_MIN_WIDTH && sessionCompactOverride !== null) {
        sessionCompactOverride = null;
        setCompactOverride(null);
      }
      setStoredPreference(readStoredSidebarPreference());
    };
    syncViewport();

    const wideQuery = window.matchMedia(`(min-width: ${SIDEBAR_WIDE_MIN_WIDTH}px)`);
    const desktopQuery = window.matchMedia(`(min-width: ${SIDEBAR_DESKTOP_MIN_WIDTH}px)`);
    wideQuery.addEventListener('change', syncViewport);
    desktopQuery.addEventListener('change', syncViewport);
    window.addEventListener('resize', syncViewport);
    const observer =
      typeof ResizeObserver === 'undefined'
        ? undefined
        : new ResizeObserver(() => {
            syncViewport();
          });
    observer?.observe(document.documentElement);

    let frame = window.requestAnimationFrame(() => {
      setReady(true);
    });

    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
      wideQuery.removeEventListener('change', syncViewport);
      desktopQuery.removeEventListener('change', syncViewport);
      window.removeEventListener('resize', syncViewport);
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.sidebarCollapsed = String(collapsed);
  }, [collapsed]);

  const toggle = useCallback(() => {
    const { viewportWidth: width, storedPreference: stored } = currentViewportState();
    if (width < SIDEBAR_DESKTOP_MIN_WIDTH) return;

    if (width >= SIDEBAR_WIDE_MIN_WIDTH) {
      const currentlyCollapsed = resolveSidebarCollapsed({
        viewportWidth: width,
        storedPreference: stored,
        compactOverride: null
      });
      const next: SidebarPreference = currentlyCollapsed ? 'expanded' : 'collapsed';
      writeStoredSidebarPreference(next);
      setStoredPreference(next);
      return;
    }

    const currentlyCollapsed = resolveSidebarCollapsed({
      viewportWidth: width,
      storedPreference: stored,
      compactOverride: sessionCompactOverride
    });
    const nextOverride = !currentlyCollapsed;
    sessionCompactOverride = nextOverride;
    setCompactOverride(nextOverride);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return;
      if (!(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey) return;
      if (event.key.toLowerCase() !== 'b') return;
      if (window.innerWidth < SIDEBAR_DESKTOP_MIN_WIDTH) return;
      if (isEditableShortcutTarget(event.target) || isEditableShortcutTarget(document.activeElement)) return;
      event.preventDefault();
      toggle();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [toggle]);

  return { collapsed, ready, toggle, shortcutLabel };
}
