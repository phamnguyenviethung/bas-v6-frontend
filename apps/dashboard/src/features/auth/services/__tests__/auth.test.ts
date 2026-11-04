import { expect, test } from 'bun:test';
import { parseDashboardUser } from '../auth.service';
const user = {
  id: 'u1',
  name: 'Test staff',
  email: 'staff@example.test',
  profile: { isActive: true, onboardingCompleted: true },
  roles: [
    { id: 'r1', code: 'staff' },
    { id: 'r2', code: 'admin' }
  ]
};
test('dashboard trusts active profiles and recognized roles from current staff API', () => {
  expect(parseDashboardUser(user).roles).toHaveLength(2);
  for (const roles of [[], [{ id: 'r1', code: 'administrator' }], 'admin', null])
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
