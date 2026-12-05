export type ThemeId = 'default' | 'xmas';
export interface SiteAppearance {
  themeId: ThemeId;
  decorEnabled: boolean;
  effectsEnabled: boolean;
}
export type DecorationSlot =
  | 'brand'
  | 'header'
  | 'hero'
  | 'composer'
  | 'submit'
  | 'faq'
  | 'mine'
  | 'notFound'
  | 'footer';
export const defaultAppearance: SiteAppearance = { themeId: 'default', decorEnabled: true, effectsEnabled: false };
export const themePresets = {
  default: { name: 'Mặc định', effects: false },
  xmas: { name: 'Góc thư mùa đông', effects: true }
} as const;
export function parseAppearance(input: unknown): SiteAppearance {
  if (!input || typeof input !== 'object') throw new Error('Invalid appearance');
  const row = input as Record<string, unknown>;
  if (
    (row.themeId !== 'default' && row.themeId !== 'xmas') ||
    typeof row.decorEnabled !== 'boolean' ||
    typeof row.effectsEnabled !== 'boolean' ||
    (row.effectsEnabled && (!row.decorEnabled || row.themeId !== 'xmas'))
  )
    throw new Error('Invalid appearance');
  return { themeId: row.themeId, decorEnabled: row.decorEnabled, effectsEnabled: row.effectsEnabled };
}
export function previewAppearance(search: Record<string, unknown>) {
  const themeId = search.theme === 'xmas' ? 'xmas' : 'default';
  const decorEnabled = search.decor !== 'off';
  return {
    themeId,
    decorEnabled,
    effectsEnabled: themeId === 'xmas' && decorEnabled && search.effects !== 'off'
  } satisfies SiteAppearance;
}

export interface ResolvedAppearance {
  appearance: SiteAppearance;
  /** When the backend's answer may change (a schedule starts or ends); null when nothing is scheduled. */
  activeUntil: string | null;
}

export function parseResolvedAppearance(input: unknown): ResolvedAppearance {
  const appearance = parseAppearance(input);
  const raw = (input as Record<string, unknown>).activeUntil;
  const time = typeof raw === 'string' ? Date.parse(raw) : Number.NaN;
  return { appearance, activeUntil: Number.isFinite(time) ? new Date(time).toISOString() : null };
}

export const MAX_APPEARANCE_REFRESH_MS = 60 * 60 * 1000;

/** Refetch just after the current theme expires, and at least hourly to pick up newly created schedules. */
export function appearanceRefreshDelay(activeUntil: string | null, now = Date.now()) {
  if (!activeUntil) return MAX_APPEARANCE_REFRESH_MS;
  return Math.min(Math.max(Date.parse(activeUntil) - now + 1000, 1000), MAX_APPEARANCE_REFRESH_MS);
}
