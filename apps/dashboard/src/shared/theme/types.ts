export type ThemeId = 'default' | 'xmas';

export interface DashboardAppearance {
  themeId: ThemeId;
  decorEnabled: boolean;
  effectsEnabled: boolean;
}

export type DashboardDecorationSlot =
  | 'brand'
  | 'topbar'
  | 'sidebar-header'
  | 'sidebar-body'
  | 'sidebar-credit'
  | 'welcome-banner';

export const APPEARANCE_STORAGE_KEY = 'bas-dashboard-appearance';

export const defaultAppearance: DashboardAppearance = {
  themeId: 'default',
  decorEnabled: true,
  effectsEnabled: false
};

export const themePresets = {
  default: { name: 'Mặc định', effects: false },
  xmas: { name: 'Xmas', effects: true }
} as const;

export function parseAppearance(input: unknown): DashboardAppearance {
  if (!input || typeof input !== 'object') throw new Error('Invalid dashboard appearance');
  const row = input as Record<string, unknown>;
  if (
    (row.themeId !== 'default' && row.themeId !== 'xmas') ||
    typeof row.decorEnabled !== 'boolean' ||
    typeof row.effectsEnabled !== 'boolean' ||
    (row.effectsEnabled && (!row.decorEnabled || row.themeId !== 'xmas'))
  ) {
    throw new Error('Invalid dashboard appearance');
  }
  return {
    themeId: row.themeId,
    decorEnabled: row.decorEnabled,
    effectsEnabled: row.effectsEnabled
  };
}

export function readCachedAppearance(): DashboardAppearance | null {
  try {
    const raw = localStorage.getItem(APPEARANCE_STORAGE_KEY);
    if (!raw) return null;
    return parseAppearance(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function writeCachedAppearance(value: DashboardAppearance): void {
  try {
    localStorage.setItem(APPEARANCE_STORAGE_KEY, JSON.stringify(value));
  } catch {
    // Ignore storage quota / private mode failures.
  }
}

export const MAX_APPEARANCE_REFRESH_MS = 60 * 60 * 1000;

export function parseActiveUntil(input: unknown): string | null {
  const raw = input && typeof input === 'object' ? (input as Record<string, unknown>).activeUntil : undefined;
  const time = typeof raw === 'string' ? Date.parse(raw) : Number.NaN;
  return Number.isFinite(time) ? new Date(time).toISOString() : null;
}

/** Refetch just after a scheduled theme starts or ends, and at least hourly for new schedules. */
export function appearanceRefreshDelay(activeUntil: string | null, now = Date.now()) {
  if (!activeUntil) return MAX_APPEARANCE_REFRESH_MS;
  return Math.min(Math.max(Date.parse(activeUntil) - now + 1000, 1000), MAX_APPEARANCE_REFRESH_MS);
}
