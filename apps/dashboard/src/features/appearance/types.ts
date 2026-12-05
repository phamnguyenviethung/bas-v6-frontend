import type { CSSProperties, RefObject } from 'react';
import type {
  GetApiAdminAppearanceByTargetSchedules200Item,
  GetApiAdminSiteAppearance200,
  GetApiSiteAppearance200,
  PutApiAdminSiteAppearanceBody
} from '@bas/api/dashboard';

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

export type ThemeSchedule = GetApiAdminAppearanceByTargetSchedules200Item;
export type ResolvedAppearance = GetApiSiteAppearance200;
export type ScheduleStatus = 'running' | 'upcoming' | 'ended';

/** startsAt/endsAt are `YYYY-MM-DDTHH:mm` wall-clock values in Asia/Ho_Chi_Minh. */
export interface ScheduleDraft extends Appearance {
  label: string;
  startsAt: string;
  endsAt: string;
}

export interface ScheduleFieldError {
  field: 'startsAt' | 'endsAt' | 'label';
  message: string;
}

export interface ScheduleCardModel {
  id: string;
  title: string;
  themeName: string;
  themeId: Appearance['themeId'];
  range: string;
  details: string;
  status: ScheduleStatus;
  statusLabel: string;
}

export interface ScheduleEditorModel {
  open: boolean;
  editing: boolean;
  values: ScheduleDraft;
  saving: boolean;
  error?: string;
  fieldError?: ScheduleFieldError;
  previewRef: RefObject<HTMLDivElement | null>;
  previewStyle: CSSProperties;
  previewUrl?: string;
  setLabel: (label: string) => void;
  setRange: (range: Partial<Pick<ScheduleDraft, 'startsAt' | 'endsAt'>>) => void;
  chooseTheme: (id: Appearance['themeId']) => void;
  setDecor: (on: boolean) => void;
  setEffects: (on: boolean) => void;
  close: () => void;
  save: () => void;
}

export interface ThemeSchedulesModel {
  target: AppearanceTarget;
  loading: boolean;
  error?: string;
  items: ScheduleCardModel[];
  showEnded: boolean;
  current?: { title: string; detail: string; scheduled: boolean };
  editor: ScheduleEditorModel;
  pendingDelete?: { id: string; title: string };
  deleting: boolean;
  deleteError?: string;
  setShowEnded: (show: boolean) => void;
  create: () => void;
  edit: (id: string) => void;
  askDelete: (id: string) => void;
  cancelDelete: () => void;
  confirmDelete: () => void;
  retry: () => void;
}
