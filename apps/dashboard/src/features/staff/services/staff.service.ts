import {
  deleteApiStaffById,
  getApiStaff,
  getApiStaffById,
  patchApiStaffById,
  putApiStaffByIdRoles,
  postApiStaff,
  getApiRoles,
  getApiPermissions
} from '@bas/api/dashboard';
import type { GetApiStaffParams } from '@bas/api/dashboard';
import { DashboardApiError } from '@/shared/services/error-message';
import type { StaffFilters, StaffFormValues } from '../types';
export function staffListParams(filters: StaffFilters): GetApiStaffParams {
  return {
    limit: 20,
    offset: (filters.page - 1) * 20,
    searchValue: filters.search.trim() || undefined,
    searchField: filters.field,
    sortBy: 'createdAt' as const,
    sortDirection: 'desc' as const,
    roleId: filters.roleId === 'all' ? undefined : filters.roleId,
    generation: /^[1-9]\d*$/.test(filters.generation) ? Number(filters.generation) : undefined,
    isActive: filters.isActive === 'all' ? undefined : filters.isActive === 'true',
    workingStatus:
      filters.workingStatus === 'active' || filters.workingStatus === 'inactive' ? filters.workingStatus : undefined
  };
}
export const loadStaff = (filters: StaffFilters, signal: AbortSignal) => getApiStaff(staffListParams(filters), signal);
export const loadStaffDetail = async (id: string, signal: AbortSignal) =>
  (await getApiStaffById(encodeURIComponent(id), signal)).user;
export const loadPermissions = (signal?: AbortSignal) => getApiPermissions(signal);
export const loadRoles = (signal?: AbortSignal) => getApiRoles(signal);
export function staffFormErrors(
  values: StaffFormValues,
  creating: boolean
): Partial<Record<keyof StaffFormValues, string>> {
  const errors: Partial<Record<keyof StaffFormValues, string>> = {};
  if (values.nickname.trim().length > 80) errors.nickname = 'Nickname tối đa 80 ký tự.';
  if (!values.name.trim()) errors.name = 'Vui lòng nhập họ tên.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Vui lòng nhập email hợp lệ.';
  if (creating && values.password && (values.password.length < 8 || values.password.length > 128))
    errors.password = 'Mật khẩu cần từ 8 đến 128 ký tự.';
  if (values.generation && (!/^[1-9]\d*$/.test(values.generation) || Number(values.generation) > 2147483647))
    errors.generation = 'Generation phải là số nguyên dương.';
  if (values.dob) {
    const date = new Date(`${values.dob}T00:00:00Z`);
    const today = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Ho_Chi_Minh',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).format(new Date());
    if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== values.dob || values.dob > today)
      errors.dob = 'Ngày sinh chưa hợp lệ hoặc ở tương lai.';
  }
  return errors;
}
export function staffFormError(values: StaffFormValues, creating: boolean) {
  return Object.values(staffFormErrors(values, creating))[0];
}
export async function saveStaff(input: { id?: string; values: StaffFormValues }) {
  const error = staffFormError(input.values, !input.id);
  if (error) throw new DashboardApiError(422, error);
  const values = input.values;
  const payload = {
    name: values.name.trim(),
    email: values.email.trim(),
    profile: {
      nickname: values.nickname.trim() || null,
      generation: values.generation ? Number(values.generation) : null,
      dob: values.dob || null,
      sex: values.sex || null,
      isActive: values.isActive,
      workingStatus: values.workingStatus
    }
  };
  if (input.id) return patchApiStaffById(encodeURIComponent(input.id), payload);
  return postApiStaff({ ...payload, ...(values.password ? { password: values.password } : {}) });
}
export const removeStaff = (id: string) => deleteApiStaffById(encodeURIComponent(id));
export const saveStaffRoles = (input: { id: string; roleIds: string[] }) =>
  putApiStaffByIdRoles(encodeURIComponent(input.id), { roleIds: input.roleIds });
export const saveSuperAdmin = (input: { id: string; isSuperAdmin: boolean }) =>
  patchApiStaffById(encodeURIComponent(input.id), { isSuperAdmin: input.isSuperAdmin });
