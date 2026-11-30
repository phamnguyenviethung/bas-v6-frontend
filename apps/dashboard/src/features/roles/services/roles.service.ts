import {
  deleteApiRolesById,
  getApiPermissions,
  getApiRoles,
  patchApiRolesById,
  postApiRoles
} from '@bas/api/dashboard';
import { DashboardApiError } from '@/shared/services/error-message';
import type { RoleFormValues } from '../types';

export const loadRoles = (signal?: AbortSignal) => getApiRoles(signal);
export const loadPermissions = (signal?: AbortSignal) => getApiPermissions(signal);
export const removeRole = (id: string) => deleteApiRolesById(encodeURIComponent(id));

export function roleFormError(values: RoleFormValues): string | undefined {
  if (!values.name.trim()) return 'Vui lòng nhập tên vai trò.';
  if (!values.id && !/^[a-z][a-z0-9_-]{0,63}$/.test(values.code))
    return 'Mã vai trò gồm chữ thường, số, dấu gạch ngang hoặc gạch dưới; bắt đầu bằng chữ.';
  return undefined;
}

export function withImpliedPermissions(
  selected: readonly string[],
  catalogue: readonly { code: string; includes: readonly string[] }[],
  code: string,
  checked: boolean
) {
  const next = new Set(selected);
  if (checked) next.add(code);
  else next.delete(code);
  for (const permission of catalogue)
    if (next.has(permission.code)) for (const included of permission.includes) next.add(included);
  return [...next];
}

export async function saveRole(values: RoleFormValues) {
  const error = roleFormError(values);
  if (error) throw new DashboardApiError(422, error);
  const payload = {
    name: values.name.trim(),
    description: values.description.trim() || null,
    permissions: values.permissions
  };
  return values.id
    ? patchApiRolesById(encodeURIComponent(values.id), payload)
    : postApiRoles({ ...payload, code: values.code });
}
