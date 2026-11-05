import { getApiAdminSiteAppearance, putApiAdminSiteAppearance } from '@bas/api/dashboard';
import type { Appearance } from '../types';
export const loadAppearance = (signal?: AbortSignal) => getApiAdminSiteAppearance(signal);
export const saveAppearance = (values: Appearance) => putApiAdminSiteAppearance(values);
export function previewUrl(base: string, values: Appearance, mode: 'light' | 'dark') {
  const url = new URL('/theme-preview', base);
  url.search = new URLSearchParams({
    theme: values.themeId,
    decor: values.decorEnabled ? 'on' : 'off',
    effects: values.effectsEnabled ? 'on' : 'off',
    mode
  }).toString();
  return url.href;
}
export function appearanceEqual(a: Appearance, b: Appearance) {
  return a.themeId === b.themeId && a.decorEnabled === b.decorEnabled && a.effectsEnabled === b.effectsEnabled;
}
