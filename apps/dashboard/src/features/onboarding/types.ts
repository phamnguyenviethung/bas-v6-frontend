import type { RefObject } from 'react';
import type { StaffUser } from '@bas/api/dashboard';
export type { LibraryAvatarStyle as AvatarStyle } from '@/shared/config/avatar-catalog';
import type { LibraryAvatarStyle as AvatarStyle } from '@/shared/config/avatar-catalog';
export type AvatarChoice =
  | { kind: 'dicebear'; style: AvatarStyle; seed: string }
  | { kind: 'upload'; file: File }
  | { kind: 'existing' };
export type OnboardingValues = {
  name: string;
  nickname: string;
  description: string;
  dob: string;
  sex: '' | 'male' | 'female' | 'other';
  dobUndisclosed: boolean;
  sexUndisclosed: boolean;
  avatar: AvatarChoice;
};
export type OnboardingErrors = Partial<Record<keyof OnboardingValues, string>>;
export type OnboardingModel = {
  headingRef: RefObject<HTMLHeadingElement | null>;
  formRef: RefObject<HTMLFormElement | null>;
  step: number;
  values: OnboardingValues;
  errors: OnboardingErrors;
  update: (patch: Partial<OnboardingValues>) => void;
  back: () => void;
  next: () => void;
  goTo: (step: number) => void;
  submit: () => void;
  saving: boolean;
  savingLabel: string;
  error?: string;
  avatarUrl?: string;
  avatarTab: 'library' | 'upload';
  setAvatarTab: (value: string) => void;
  style: AvatarStyle;
  setStyle: (value: string) => void;
  avatars: { seed: string; url: string }[];
  avatarsLoading: boolean;
  avatarsError?: string;
  retryAvatars: () => void;
  selectAvatar: (seed: string) => void;
  shuffle: () => void;
  selectFile: (file?: File) => void;
  fileError?: string;
  today: string;
};
export type OnboardingUser = Pick<StaffUser, 'id' | 'name' | 'email' | 'image' | 'profile'>;
