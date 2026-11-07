import { useEffect, useRef, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { dashboardErrorMessage } from '@/shared/services/error-message';
import { sessionKey } from '@/features/auth';
import {
  loadPermissions,
  loadRoles,
  removeRole,
  roleFormError,
  saveRole,
  withImpliedPermissions
} from '../services/roles.service';
import { emptyRole, SYSTEM_ROLE_CODES, type RoleFormValues } from '../types';

export function useRoleEditor(userId: string, roleId?: string) {
  const client = useQueryClient();
  const navigate = useNavigate();
  const creating = !roleId;
  const roles = useQuery({ queryKey: ['roles', userId], queryFn: ({ signal }) => loadRoles(signal) });
  const permissions = useQuery({
    queryKey: ['permissions', userId],
    queryFn: ({ signal }) => loadPermissions(signal)
  });
  const role = roles.data?.roles.find((item) => item.id === roleId);
  const [values, setValues] = useState<RoleFormValues>(emptyRole);
  const [error, setError] = useState<string>();
  const [notice, setNotice] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const hydrated = useRef<string | undefined>(undefined);
  useEffect(() => {
    if (!role || hydrated.current === role.id) return;
    hydrated.current = role.id;
    setValues({
      id: role.id,
      code: role.code,
      name: role.name,
      description: role.description ?? '',
      permissions: role.permissions
    });
  }, [role]);
  const refresh = () => {
    void client.invalidateQueries({ queryKey: ['roles', userId] });
    void client.invalidateQueries({ queryKey: ['staff', userId] });
    void client.invalidateQueries({ queryKey: sessionKey });
  };
  const save = useMutation({
    mutationFn: saveRole,
    onSuccess: async (result) => {
      refresh();
      if (creating) await navigate({ to: '/roles/$roleId', params: { roleId: result.role.id } });
      else {
        hydrated.current = undefined;
        setNotice('Đã lưu vai trò. Quyền mới có hiệu lực ngay.');
      }
    }
  });
  const remove = useMutation({
    mutationFn: removeRole,
    onSuccess: async () => {
      refresh();
      await navigate({ to: '/roles' });
    }
  });
  const catalogue = permissions.data?.permissions ?? [];
  const system = Boolean(role && SYSTEM_ROLE_CODES.includes(role.code));
  return {
    creating,
    system,
    role,
    loading: roles.isPending || permissions.isPending,
    notFound: !creating && roles.isSuccess && !role,
    loadError: roles.isError
      ? dashboardErrorMessage(roles.error)
      : permissions.isError
        ? dashboardErrorMessage(permissions.error)
        : undefined,
    retry: () => {
      void roles.refetch();
      void permissions.refetch();
    },
    catalogue,
    values,
    update: (patch: Partial<RoleFormValues>) => {
      setValues((v) => ({ ...v, ...patch }));
      setError(undefined);
      setNotice('');
    },
    togglePermission: (code: RoleFormValues['permissions'][number], checked: boolean) => {
      setValues((v) => ({
        ...v,
        permissions: withImpliedPermissions(v.permissions, catalogue, code, checked) as RoleFormValues['permissions']
      }));
      setNotice('');
    },
    notice,
    save: () => {
      const found = roleFormError(values);
      setError(found);
      if (!found && !save.isPending && permissions.isSuccess) save.mutate(values);
    },
    saving: save.isPending,
    saveError: error ?? (save.isError ? dashboardErrorMessage(save.error) : undefined),
    confirmDelete,
    askDelete: () => {
      remove.reset();
      setConfirmDelete(true);
    },
    cancelDelete: () => {
      if (!remove.isPending) setConfirmDelete(false);
    },
    deleteRole: () => {
      if (roleId && !system && !remove.isPending) remove.mutate(roleId);
    },
    deleting: remove.isPending,
    deleteError: remove.isError ? dashboardErrorMessage(remove.error) : undefined
  };
}
