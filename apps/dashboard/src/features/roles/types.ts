import type { PermissionCode } from '@/shared/services/access';
export type { StaffRole as RoleRecord } from '@bas/api/dashboard';
export type RoleFormValues = {
  id?: string;
  code: string;
  name: string;
  description: string;
  permissions: PermissionCode[];
};
export const emptyRole: RoleFormValues = { code: '', name: '', description: '', permissions: [] };
export const SYSTEM_ROLE_CODES = ['admin', 'staff'];
