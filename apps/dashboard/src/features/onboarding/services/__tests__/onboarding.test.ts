import { expect, mock, test } from 'bun:test';
import {
  avatarUrl,
  avatarFileError,
  initialOnboardingValues,
  onboardingErrors,
  saveOnboarding,
  type UploadedAvatar
} from '../onboarding.service';
import type { OnboardingUser, OnboardingValues } from '../../types';
import type { StaffUser } from '@bas/api/dashboard';
const user = {
  id: 'u1',
  name: 'user@example.test',
  email: 'user@example.test',
  image: null,
  profile: { nickname: null, description: null, dob: null, sex: null, dobUndisclosed: false, sexUndisclosed: false }
} as OnboardingUser;
const draft = (): OnboardingValues => ({ ...initialOnboardingValues(user), name: ' Họ tên ', nickname: ' Mây ' });
test('email imports start with blank names and explicit privacy defaults', () => {
  const values = initialOnboardingValues(user);
  expect(values.name).toBe('');
  expect(values.nickname).toBe('');
  expect(values.dobUndisclosed).toBe(true);
  expect(values.sexUndisclosed).toBe(true);
  expect(Object.keys(onboardingErrors(values))).toEqual(['name', 'nickname']);
  expect(onboardingErrors(draft())).toEqual({});
});
test('disclosed demographics are validated and unsupported avatar files are rejected', () => {
  expect(onboardingErrors({ ...draft(), dobUndisclosed: false, dob: '2025-02-30' }).dob).toBeDefined();
  expect(onboardingErrors({ ...draft(), dobUndisclosed: false, dob: '2099-01-01' }).dob).toBeDefined();
  expect(onboardingErrors({ ...draft(), sexUndisclosed: false }).sex).toBeDefined();
  expect(avatarFileError(new File(['x'], 'bad.svg', { type: 'image/svg+xml' }))).toBeDefined();
  expect(
    avatarFileError(new File([new Uint8Array(5 * 1024 * 1024 + 1)], 'big.png', { type: 'image/png' }))
  ).toBeDefined();
});
test('private values are cleared and no extra privileges are submitted', async () => {
  const complete = mock(async () => ({ user: {} as StaffUser }));
  const upload = mock(async () => ({ publicId: 'avatar', url: 'https://example.test/avatar' }));
  await saveOnboarding(
    { ...draft(), dob: '2000-01-01', sex: 'female' },
    undefined,
    () => {},
    () => {},
    { upload, complete }
  );
  expect(complete.mock.calls[0]?.[0]).toMatchObject({
    name: 'Họ tên',
    nickname: 'Mây',
    dob: null,
    sex: null,
    dobUndisclosed: true,
    sexUndisclosed: true
  });
  expect(upload).not.toHaveBeenCalled();
});
test('a successful avatar upload is reused when the final profile save fails and is retried', async () => {
  const file = new File(['png'], 'avatar.png', { type: 'image/png' });
  const values = { ...draft(), avatar: { kind: 'upload' as const, file } };
  let uploaded: UploadedAvatar | undefined;
  const upload = mock(async () => ({ publicId: 'user/avatar', url: 'https://cdn.test/avatar' }));
  let fail = true;
  const complete = mock(async () => {
    if (fail) throw new Error('offline');
    return { user: {} as StaffUser };
  });
  const remember = (value: UploadedAvatar) => {
    uploaded = value;
  };
  await expect(saveOnboarding(values, uploaded, remember, () => {}, { upload, complete })).rejects.toThrow('offline');
  fail = false;
  await saveOnboarding(values, uploaded, remember, () => {}, { upload, complete });
  expect(upload).toHaveBeenCalledTimes(1);
  expect(complete).toHaveBeenCalledTimes(2);
});

test('avatar previews render deterministically without network requests', async () => {
  const first = await avatarUrl('notionists', 'test-seed');
  expect(first.startsWith('data:image/svg+xml')).toBe(true);
  expect(await avatarUrl('notionists', 'test-seed')).toBe(first);
  expect(await avatarUrl('lorelei', 'test-seed')).not.toBe(first);
});

test('all catalogue styles render locally and saved avatar URLs resolve', async () => {
  const { avatarStyles } = await import('@/shared/config/avatar-catalog');
  const { resolveAvatarImage } = await import('@/shared/services/avatar-library');
  expect(avatarStyles).toHaveLength(61);
  for (const style of avatarStyles) {
    const image = await avatarUrl(style.value, 'catalog-seed');
    expect(image.startsWith('data:image/svg+xml')).toBe(true);
    expect(await resolveAvatarImage(`https://api.dicebear.com/10.x/${style.value}/svg?seed=catalog-seed`)).toBe(image);
  }
  expect(await resolveAvatarImage('https://cdn.test/avatar.png')).toBe('https://cdn.test/avatar.png');
  expect(await resolveAvatarImage(null)).toBeUndefined();
});
