export const SIDEBAR_STORAGE_KEY = 'bas-dashboard-sidebar';
export const SIDEBAR_DESKTOP_MIN_WIDTH = 901;
export const SIDEBAR_WIDE_MIN_WIDTH = 1280;

export type SidebarPreference = 'expanded' | 'collapsed';

export function parseSidebarPreference(raw: string | null | undefined): SidebarPreference | null {
  return raw === 'expanded' || raw === 'collapsed' ? raw : null;
}

export function resolveSidebarCollapsed({
  viewportWidth,
  storedPreference,
  compactOverride
}: {
  viewportWidth: number;
  storedPreference: SidebarPreference | null;
  compactOverride: boolean | null;
}): boolean {
  if (viewportWidth < SIDEBAR_DESKTOP_MIN_WIDTH) return false;
  if (viewportWidth < SIDEBAR_WIDE_MIN_WIDTH) return compactOverride ?? true;
  return storedPreference === 'collapsed';
}

export function isEditableShortcutTarget(target: EventTarget | null): boolean {
  if (!target || typeof Element === 'undefined' || !(target instanceof Element)) return false;
  if (target.closest('input, textarea, select, [contenteditable="true"], [contenteditable=""], .ProseMirror')) {
    return true;
  }
  return target instanceof HTMLElement && target.isContentEditable;
}

export function readStoredSidebarPreference(): SidebarPreference | null {
  try {
    return parseSidebarPreference(window.localStorage.getItem(SIDEBAR_STORAGE_KEY));
  } catch {
    return null;
  }
}

export function writeStoredSidebarPreference(preference: SidebarPreference): void {
  try {
    window.localStorage.setItem(SIDEBAR_STORAGE_KEY, preference);
  } catch {}
}

export function isApplePlatform(): boolean {
  if (typeof navigator === 'undefined') return false;
  const platform =
    (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData?.platform ||
    navigator.platform ||
    navigator.userAgent;
  return /mac|iphone|ipad|ipod/i.test(platform);
}
