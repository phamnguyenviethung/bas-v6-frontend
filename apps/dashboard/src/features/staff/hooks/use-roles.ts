import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { dashboardErrorMessage } from '@/shared/services/error-message';
import { loadRoles, loadPermissions, removeRole, saveRole } from '../services/staff.service';
import { sessionKey } from '@/features/auth';
import type { RoleFormValues, RoleRecord } from '../types';
const initial: RoleFormValues = { code: '', name: '', description: '', permissions: [] };
export function useRoles(userId: string) {
  const client = useQueryClient();
  const key = ['roles', userId];
  const query = useQuery({ queryKey: key, queryFn: ({ signal }) => loadRoles(signal) });
  const permissions = useQuery({ queryKey: ['permissions', userId], queryFn: ({ signal }) => loadPermissions(signal) });
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState(initial);
  const [deleting, setDeleting] = useState<RoleRecord>();
  const [notice, setNotice] = useState('');
  const save = useMutation({
    mutationFn: saveRole,
    onSuccess: () => {
      setOpen(false);
      setNotice('Đã lưu vai trò.');
      void client.invalidateQueries({ queryKey: key });
      void client.invalidateQueries({ queryKey: ['staff', userId] });
      void client.invalidateQueries({ queryKey: sessionKey });
    }
  });
  const remove = useMutation({
    mutationFn: removeRole,
    onSuccess: () => {
      setDeleting(undefined);
      setNotice('Đã xóa vai trò.');
      void client.invalidateQueries({ queryKey: key });
    }
  });
  return {
    catalogue: permissions.data?.permissions ?? [],
    catalogueLoading: permissions.isPending,
    catalogueError: permissions.isError ? dashboardErrorMessage(permissions.error) : undefined,
    retryCatalogue: () => {
      void permissions.refetch();
    },
    roles: query.data?.roles ?? [],
    loading: query.isPending,
    error: query.isError ? dashboardErrorMessage(query.error) : undefined,
    retry: () => {
      void query.refetch();
    },
    open,
    values,
    notice,
    edit: (role?: RoleRecord) => {
      save.reset();
      setValues(
        role
          ? {
              id: role.id,
              code: role.code,
              name: role.name,
              description: role.description ?? '',
              permissions: role.permissions
            }
          : initial
      );
      setOpen(true);
    },
    update: (patch: Partial<RoleFormValues>) => setValues((v) => ({ ...v, ...patch })),
    togglePermission: (code: RoleFormValues['permissions'][number], checked: boolean) => {
      setValues((current) => {
        const next = new Set(current.permissions);
        if (checked) next.add(code);
        else next.delete(code);
        for (const permission of permissions.data?.permissions ?? [])
          if (next.has(permission.code)) for (const included of permission.includes) next.add(included);
        return { ...current, permissions: [...next] };
      });
    },
    close: () => {
      if (!save.isPending) setOpen(false);
    },
    save: () => {
      if (!save.isPending && permissions.isSuccess) save.mutate(values);
    },
    saving: save.isPending,
    saveError: save.isError ? dashboardErrorMessage(save.error) : undefined,
    deleting,
    askDelete: (role: RoleRecord) => {
      remove.reset();
      setDeleting(role);
    },
    cancelDelete: () => {
      if (!remove.isPending) setDeleting(undefined);
    },
    deleteRole: () => {
      if (deleting && !remove.isPending) remove.mutate(deleting.id);
    },
    deletingPending: remove.isPending,
    deleteError: remove.isError ? dashboardErrorMessage(remove.error) : undefined
  };
}
