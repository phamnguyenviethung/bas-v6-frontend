import { expect, test } from 'bun:test';
import { accessFingerprint, allows, can, hasRole, landingPage, pageAccess } from '@/shared/services/access';
import type { DashboardUser } from '@/shared/types';
const base = {
  id: 'u',
  isSuperAdmin: false,
  roles: [],
  permissions: [],
  profile: { isActive: true, onboardingCompleted: true }
} as unknown as DashboardUser;
test('custom roles and multiple grants drive policy without implicit admin privileges', () => {
  const admin = { ...base, roles: [{ id: 'a', code: 'admin', permissions: [] }] } as unknown as DashboardUser;
  expect(allows(admin, pageAccess.staff)).toBe(false);
  expect(can(admin, 'confessions:read')).toBe(false);
  const user = { ...base, permissions: ['confessions:manage', 'content:manage'] } as DashboardUser;
  expect(can(user, 'confessions:read')).toBe(true);
  expect(can(user, 'feedback:read')).toBe(false);
  expect(allows(user, pageAccess.faqs)).toBe(true);
  expect(allows(user, pageAccess.feedback)).toBe(false);
  expect(allows(user, pageAccess.categories)).toBe(false);
  expect(allows({ ...base, permissions: ['feedback:read'] } as DashboardUser, pageAccess.feedback)).toBe(true);
  expect(
    allows({ ...base, isSuperAdmin: true }, { roles: ['any'], superAdminOnly: true, permissions: ['content:manage'] })
  ).toBe(true);
  expect(hasRole(admin, ['admin'])).toBe(true);
});
test('landing and fingerprints cover empty access, FAQ-only and live permission changes', () => {
  expect(landingPage(base)).toBe('/profile');
  expect(landingPage({ ...base, permissions: ['content:manage'] })).toBe('/faqs');
  expect(landingPage({ ...base, permissions: ['feedback:read'] })).toBe('/feedback');
  expect(landingPage({ ...base, permissions: ['confessions:manage'] })).toBe('/');
  expect(accessFingerprint(base)).not.toBe(accessFingerprint({ ...base, isSuperAdmin: true }));
  expect(accessFingerprint(base)).not.toBe(accessFingerprint({ ...base, permissions: ['content:manage'] }));
  expect(accessFingerprint(base)).not.toBe(accessFingerprint({ ...base, permissions: ['feedback:read'] }));
  expect(accessFingerprint(null)).toBe('');
});
