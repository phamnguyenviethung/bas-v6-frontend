import type { StaffUser } from '@bas/api/dashboard';
export type DashboardUser = Pick<StaffUser, 'id' | 'name' | 'email' | 'roles' | 'profile'>;
export type DashboardSession = { user: DashboardUser; signOut: () => void; signingOut: boolean };
