import type { CSSProperties, RefObject } from 'react';
import type { GetApiAdminSiteAppearance200, PutApiAdminSiteAppearanceBody } from '@bas/api/dashboard';

export type AppearanceTarget = 'confessions' | 'dashboard';
export type Appearance = PutApiAdminSiteAppearanceBody;

export const defaultAppearance: Appearance = {
  themeId: 'default',
  decorEnabled: true,
  effectsEnabled: false
};

export interface AppearanceModel {
  target: AppearanceTarget;
  values: Appearance;
  loading: boolean;
  saving: boolean;
  dirty: boolean;
  error?: string;
  notice: string;
  previewRef: RefObject<HTMLDivElement | null>;
  previewStyle: CSSProperties;
  updatedAt?: string | null;
  previewUrl?: string;
  previewMode: 'light' | 'dark';
  previewMobile: boolean;
  chooseTheme: (id: Appearance['themeId']) => void;
  setDecor: (on: boolean) => void;
  setEffects: (on: boolean) => void;
  setPreviewMode: (mode: 'light' | 'dark') => void;
  setPreviewMobile: (mobile: boolean) => void;
  save: () => void;
  reset: () => void;
  retry: () => void;
}

export type AppearanceRecord = GetApiAdminSiteAppearance200;
