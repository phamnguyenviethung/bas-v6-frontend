import { useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { dashboardErrorMessage } from '@/shared/services/error-message';
import { sessionKey } from '@/features/auth';
import { loadPermissions, loadRoles, loadStaffDetail, saveStaffRoles, saveSuperAdmin } from '../services/staff.service';

export function useStaffAccess(currentUserId: string, targetId: string) {
  const client = useQueryClient();
  const prefix = ['staff', currentUserId];
  const detail = useQuery({
    queryKey: [...prefix, 'detail', targetId],
    queryFn: ({ signal }) => loadStaffDetail(targetId, signal)
  });
  const roles = useQuery({ queryKey: ['roles', currentUserId], queryFn: ({ signal }) => loadRoles(signal) });
  const permissions = useQuery({
    queryKey: ['permissions', currentUserId],
    queryFn: ({ signal }) => loadPermissions(signal)
  });
  const [roleIds, setRoleIds] = useState<string[]>();
  const [superAdmin, setSuperAdmin] = useState<boolean>();
  const [confirmFlag, setConfirmFlag] = useState(false);
  const [notice, setNotice] = useState('');
  const person = detail.data;
  useEffect(() => {
    setRoleIds(undefined);
    setSuperAdmin(undefined);
  }, [targetId]);
  const currentRoles = person?.roles.map((role) => role.id) ?? [];
  const draftRoles = roleIds ?? currentRoles;
  const draftFlag = superAdmin ?? person?.isSuperAdmin ?? false;
  const refresh = () => {
    void client.invalidateQueries({ queryKey: prefix });
    void client.invalidateQueries({ queryKey: sessionKey });
  };
  const rolesMutation = useMutation({
    mutationFn: saveStaffRoles,
    onSuccess: () => {
      setRoleIds(undefined);
      setNotice('Đã cập nhật vai trò. Quyền mới có hiệu lực ngay.');
      refresh();
    }
  });
  const flagMutation = useMutation({
    mutationFn: saveSuperAdmin,
    onSuccess: () => {
      setSuperAdmin(undefined);
      setConfirmFlag(false);
      setNotice('Đã cập nhật quyền Super Admin.');
      refresh();
    }
  });
  const own = targetId === currentUserId;
  const pending = rolesMutation.isPending || flagMutation.isPending;
  return {
    own,
    user: person,
    loading: detail.isPending,
    error: detail.isError ? dashboardErrorMessage(detail.error) : undefined,
    retry: () => {
      void detail.refetch();
    },
    roles: roles.data?.roles ?? [],
    rolesLoading: roles.isPending,
    rolesError: roles.isError ? dashboardErrorMessage(roles.error) : undefined,
    retryRoles: () => {
      void roles.refetch();
    },
    catalogue: permissions.data?.permissions ?? [],
    notice,
    pending,
    draftRoles,
    setDraftRoles: (ids: string[]) => {
      setRoleIds(ids);
      setNotice('');
    },
    rolesChanged: JSON.stringify([...draftRoles].sort()) !== JSON.stringify([...currentRoles].sort()),
    saveRoles: () => {
      if (!pending && !own) rolesMutation.mutate({ id: targetId, roleIds: draftRoles });
    },
    saveRolesError: rolesMutation.isError ? dashboardErrorMessage(rolesMutation.error) : undefined,
    superAdmin: draftFlag,
    flagChanged: draftFlag !== (person?.isSuperAdmin ?? false),
    setSuperAdmin: (value: boolean) => {
      setSuperAdmin(value);
      setNotice('');
      flagMutation.reset();
      setConfirmFlag(false);
    },
    askFlag: () => setConfirmFlag(true),
    confirmFlag,
    cancelFlag: () => {
      if (flagMutation.isPending) return;
      setConfirmFlag(false);
      setSuperAdmin(undefined);
    },
    saveFlag: () => {
      if (!pending && !own) flagMutation.mutate({ id: targetId, isSuperAdmin: draftFlag });
    },
    flagError: flagMutation.isError ? dashboardErrorMessage(flagMutation.error) : undefined
  };
}
