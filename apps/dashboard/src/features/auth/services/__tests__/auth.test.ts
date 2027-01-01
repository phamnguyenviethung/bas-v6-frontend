import { expect, test } from 'bun:test';
import { parseDashboardUser, resolveAuthCallbackUrl, resolveAuthErrorCallbackUrl } from '../auth.service';
const user = {
  isSuperAdmin: false,
  permissions: ['confessions:read'],
  id: 'u1',
  name: 'Test staff',
  email: 'staff@example.test',
  profile: { isActive: true, onboardingCompleted: true },
  roles: [
    { id: 'r1', code: 'staff', permissions: ['confessions:read'] },
    { id: 'r2', code: 'admin', permissions: [] }
  ]
};
test('dashboard trusts active profiles and recognized roles from current staff API', () => {
  expect(parseDashboardUser(user).roles).toHaveLength(2);
  expect(parseDashboardUser({ ...user, roles: [], permissions: [] }).roles).toHaveLength(0);
  expect(
    parseDashboardUser({ ...user, roles: [{ id: 'custom', code: 'content_team', permissions: ['content:manage'] }] })
      .roles
  ).toHaveLength(1);
  for (const roles of [[{ id: 'r1', code: 'administrator' }], 'admin', null])
    expect(() => parseDashboardUser({ ...user, roles })).toThrow();
  expect(() => parseDashboardUser({ ...user, profile: { isActive: false } })).toThrow();
  expect(() => parseDashboardUser({ id: 'u1', name: 'N', email: 'e', role: 'admin' })).toThrow();
  expect(() => parseDashboardUser({ ...user, id: 123 })).toThrow();
  expect(() => parseDashboardUser(null)).toThrow();
});

test('onboarding state is loaded live and required for a trusted session', () => {
  expect(
    parseDashboardUser({ ...user, profile: { ...user.profile, onboardingCompleted: false } }).profile
      .onboardingCompleted
  ).toBe(false);
  expect(() => parseDashboardUser({ ...user, profile: { isActive: true } })).toThrow();
});

test('Google OAuth callback URL preserves safe relative return paths and rejects external URLs', () => {
  const origin = 'https://dashboard.bas.test';
  expect(resolveAuthCallbackUrl(origin, '/oauth/authorize?request=req_123')).toBe(
    'https://dashboard.bas.test/oauth/authorize?request=req_123'
  );
  expect(resolveAuthErrorCallbackUrl(origin, '/oauth/authorize?request=req_123')).toBe(
    'https://dashboard.bas.test/oauth/authorize?request=req_123&loginError=google'
  );
  for (const unsafe of ['', '//evil.example/cb', 'https://evil.example/cb', 'javascript:alert(1)']) {
    expect(resolveAuthCallbackUrl(origin, unsafe)).toBe('https://dashboard.bas.test/');
  }
});
