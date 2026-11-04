import { createAuthClient } from 'better-auth/client';
import { DASHBOARD_API_BASE_URL, getApiStaffMe } from '@bas/api/dashboard';
import type { DashboardUser } from '@/shared/types';
import { DashboardApiError } from '@/shared/services/error-message';
const client = createAuthClient({ baseURL: DASHBOARD_API_BASE_URL, fetchOptions: { credentials: 'include' } });
export function parseDashboardUser(value: unknown): DashboardUser {
  if (!value || typeof value !== 'object') throw new DashboardApiError(403);
  const user = value as DashboardUser;
  if (
    typeof user.id !== 'string' ||
    typeof user.name !== 'string' ||
    typeof user.email !== 'string' ||
    user.profile?.isActive !== true ||
    typeof user.profile.onboardingCompleted !== 'boolean' ||
    !Array.isArray(user.roles) ||
    !user.roles.every((role) => role && typeof role.id === 'string' && typeof role.code === 'string') ||
    !user.roles.some((role) => role.code === 'admin' || role.code === 'staff')
  )
    throw new DashboardApiError(403);
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    image: user.image,
    roles: user.roles,
    profile: user.profile
  };
}
export async function getDashboardSession() {
  const result = await client.getSession();
  if (result.error) throw new DashboardApiError(result.error.status);
  return result.data ? parseDashboardUser((await getApiStaffMe()).user) : null;
}
export async function signInDashboard(input: { email: string; password: string }) {
  const result = await client.signIn.email({ ...input, rememberMe: true });
  if (result.error) throw new DashboardApiError(result.error.status);
  return parseDashboardUser((await getApiStaffMe()).user);
}
export async function signInGoogleDashboard() {
  const result = await client.signIn.social({
    provider: 'google',
    callbackURL: `${window.location.origin}/`,
    errorCallbackURL: `${window.location.origin}/?loginError=google`
  });
  if (result.error) throw new DashboardApiError(result.error.status);
}
export async function signOutDashboard() {
  const result = await client.signOut();
  if (result.error) throw new DashboardApiError(result.error.status);
}
