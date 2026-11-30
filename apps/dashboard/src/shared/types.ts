import type { StaffUser } from '@bas/api/dashboard';
export type DashboardUser = Pick<
  StaffUser,
  'id' | 'name' | 'email' | 'image' | 'roles' | 'profile' | 'isSuperAdmin' | 'permissions'
>;
export type DashboardSession = { user: DashboardUser; signOut: () => void; signingOut: boolean };
