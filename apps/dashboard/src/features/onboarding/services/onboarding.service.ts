import { patchApiStaffMe, postApiStaffMeAvatar, postApiStaffMeOnboarding } from '@bas/api/dashboard';
import type { PostApiStaffMeOnboardingBody, StaffUser } from '@bas/api/dashboard';
import { libraryAvatarImage } from '@/shared/services/avatar-library';
import { DashboardApiError } from '@/shared/services/error-message';
import type { AvatarStyle, OnboardingErrors, OnboardingUser, OnboardingValues } from '../types';

export { avatarStyles } from '@/shared/config/avatar-catalog';
export function avatarUrl(style: AvatarStyle, seed: string) {
  return libraryAvatarImage(style, seed);
}
export function vietnamToday() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Ho_Chi_Minh',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(new Date());
}
export function initialOnboardingValues(user: OnboardingUser): OnboardingValues {
  return {
    name: user.name === user.email ? '' : user.name,
    nickname: user.profile.nickname ?? '',
    description: user.profile.description ?? '',
    dob: user.profile.dob ?? '',
    sex: user.profile.sex ?? '',
    dobUndisclosed: user.profile.dobUndisclosed || !user.profile.dob,
    sexUndisclosed: user.profile.sexUndisclosed || !user.profile.sex,
    avatar: user.image ? { kind: 'existing' } : { kind: 'dicebear', style: 'notionists', seed: crypto.randomUUID() }
  };
}
export function onboardingErrors(values: OnboardingValues): OnboardingErrors {
  const errors: OnboardingErrors = {};
  if (!values.name.trim() || values.name.trim().length > 200)
    errors.name = 'Nhập họ và tên của bạn (tối đa 200 ký tự).';
  if (!values.nickname.trim() || values.nickname.trim().length > 80)
    errors.nickname = 'Nhập nickname của bạn (tối đa 80 ký tự).';
  if (values.description.length > 1000) errors.description = 'Mô tả tối đa 1.000 ký tự.';
  if (!values.dobUndisclosed) {
    const date = new Date(`${values.dob}T00:00:00Z`);
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(values.dob) ||
      !Number.isFinite(date.getTime()) ||
      date.toISOString().slice(0, 10) !== values.dob ||
      values.dob > vietnamToday()
    )
      errors.dob = 'Chọn ngày sinh hợp lệ hoặc chọn không tiết lộ.';
  }
  if (!values.sexUndisclosed && !['male', 'female', 'other'].includes(values.sex))
    errors.sex = 'Chọn giới tính hoặc chọn không tiết lộ.';
  return errors;
}
export function avatarFileError(file: File) {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) return 'Chọn ảnh JPG, PNG hoặc WebP.';
  if (!file.size || file.size > 5 * 1024 * 1024) return 'Ảnh cần nhỏ hơn hoặc bằng 5 MB.';
  return undefined;
}
export type UploadedAvatar = { file: File; publicId: string; url: string };
export const saveAccountProfile: typeof saveOnboarding = (values, uploaded, onUploaded, onPhase) =>
  saveOnboarding(values, uploaded, onUploaded, onPhase, { upload: postApiStaffMeAvatar, complete: patchApiStaffMe });
type SaveDependencies = {
  upload: (input: { file: File }) => Promise<{ publicId: string; url: string }>;
  complete: (input: PostApiStaffMeOnboardingBody) => Promise<{ user: StaffUser }>;
};
export async function saveOnboarding(
  values: OnboardingValues,
  uploaded: UploadedAvatar | undefined,
  onUploaded: (avatar: UploadedAvatar) => void,
  onPhase: (phase: 'uploading' | 'saving') => void,
  dependencies: SaveDependencies = { upload: postApiStaffMeAvatar, complete: postApiStaffMeOnboarding }
) {
  const error = Object.values(onboardingErrors(values))[0];
  if (error) throw new DashboardApiError(422, error);
  let avatar: PostApiStaffMeOnboardingBody['avatar'];
  if (values.avatar.kind === 'upload') {
    const file = values.avatar.file;
    const fileError = avatarFileError(file);
    if (fileError) throw new DashboardApiError(422, fileError);
    if (!uploaded || uploaded.file !== file) {
      onPhase('uploading');
      const result = await dependencies.upload({ file });
      uploaded = { file, ...result };
      onUploaded(uploaded);
    }
    avatar = { kind: 'upload', publicId: uploaded.publicId };
  } else avatar = values.avatar;
  onPhase('saving');
  return (
    await dependencies.complete({
      name: values.name.trim(),
      nickname: values.nickname.trim(),
      description: values.description.trim() || null,
      dob: values.dobUndisclosed ? null : values.dob,
      sex: values.sexUndisclosed ? null : values.sex || null,
      dobUndisclosed: values.dobUndisclosed,
      sexUndisclosed: values.sexUndisclosed,
      avatar
    })
  ).user;
}
