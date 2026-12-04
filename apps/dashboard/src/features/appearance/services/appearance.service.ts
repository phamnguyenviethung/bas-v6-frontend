import {
  getApiAdminDashboardAppearance,
  getApiAdminSiteAppearance,
  putApiAdminDashboardAppearance,
  putApiAdminSiteAppearance
} from '@bas/api/dashboard';
import type { Appearance, AppearanceRecord, AppearanceTarget } from '../types';

export function loadAppearance(target: AppearanceTarget, signal?: AbortSignal): Promise<AppearanceRecord> {
  return target === 'dashboard' ? getApiAdminDashboardAppearance(signal) : getApiAdminSiteAppearance(signal);
}

export function saveAppearance(target: AppearanceTarget, values: Appearance): Promise<AppearanceRecord> {
  return target === 'dashboard' ? putApiAdminDashboardAppearance(values) : putApiAdminSiteAppearance(values);
}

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
