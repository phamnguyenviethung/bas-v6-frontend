export type { StaffUser, StaffRole as RoleRecord } from '@bas/api/dashboard';
import type { PermissionCode } from '@/shared/services/access';
export type StaffFormValues = {
  isSuperAdmin: boolean;
  name: string;
  nickname: string;
  email: string;
  password: string;
  generation: string;
  dob: string;
  sex: '' | 'male' | 'female' | 'other';
  isActive: boolean;
  workingStatus: 'active' | 'inactive';
  roleIds: string[];
};
export type StaffFilters = {
  search: string;
  field: 'name' | 'email';
  roleId: string;
  generation: string;
  isActive: string;
  workingStatus: string;
  page: number;
};
export type StaffConfirmation = { kind: 'delete' | 'roles'; userId: string; name: string; roleIds?: string[] };
export type RoleFormValues = {
  id?: string;
  code: string;
  name: string;
  description: string;
  permissions: PermissionCode[];
};
export const emptyStaff: StaffFormValues = {
  isSuperAdmin: false,
  name: '',
  nickname: '',
  email: '',
  password: '',
  generation: '',
  dob: '',
  sex: '',
  isActive: true,
  workingStatus: 'active',
  roleIds: []
};

export type StaffImportModel = {
  open: boolean;
  show: () => void;
  close: () => void;
  input: string;
  setInput: (value: string) => void;
  count: number;
  duplicates: number;
  error?: string;
  pending: boolean;
  saveError?: string;
  result?: { imported: string[]; skipped: string[] };
  submit: () => void;
};
