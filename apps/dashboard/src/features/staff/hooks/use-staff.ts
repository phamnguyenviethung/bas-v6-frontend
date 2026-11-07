import { useEffect, useRef, useState } from 'react';
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useDebouncedValue } from '@bas/ui/hooks/use-debounced-value';
import { dashboardErrorMessage } from '@/shared/services/error-message';
import {
  applyStaffAction,
  loadRoles,
  loadStaff,
  loadStaffDetail,
  saveStaff,
  staffFormErrors
} from '../services/staff.service';
import { sessionKey } from '@/features/auth';
import { emptyStaff, type StaffConfirmation, type StaffFilters, type StaffFormValues } from '../types';
export function useStaff(userId: string) {
  const client = useQueryClient();
  const prefix = ['staff', userId];
  const [filters, setFilters] = useState<StaffFilters>({
    search: '',
    field: 'name',
    roleId: 'all',
    generation: '',
    isActive: 'all',
    workingStatus: 'all',
    page: 1
  });
  const search = useDebouncedValue(filters.search);
  const [selectedId, setSelectedId] = useState<string>();
  const [creating, setCreating] = useState(false);
  const [values, setValues] = useState<StaffFormValues>(emptyStaff);
  const [roleDraft, setRoleDraft] = useState<string[]>([]);
  const [errors, setErrors] = useState<Partial<Record<keyof StaffFormValues, string>>>({});
  const [flagConfirmation, setFlagConfirmation] = useState<{ id?: string; values: StaffFormValues }>();
  const [notice, setNotice] = useState('');
  const [confirmation, setConfirmation] = useState<StaffConfirmation>();
  const hydrated = useRef<string | undefined>(undefined);
  const list = useQuery({
    queryKey: [...prefix, 'list', { ...filters, search }],
    queryFn: ({ signal }) => loadStaff({ ...filters, search }, signal),
    placeholderData: keepPreviousData
  });
  const roles = useQuery({ queryKey: ['roles', userId], queryFn: ({ signal }) => loadRoles(signal) });
  const detail = useQuery({
    queryKey: [...prefix, 'detail', selectedId],
    queryFn: ({ signal }) => loadStaffDetail(selectedId!, signal),
    enabled: Boolean(selectedId)
  });
  useEffect(() => {
    if (detail.data && selectedId && hydrated.current !== selectedId) {
      const person = detail.data;
      setValues({
        isSuperAdmin: person.isSuperAdmin,
        name: person.name,
        nickname: person.profile.nickname ?? '',
        email: person.email,
        password: '',
        generation: person.profile.generation?.toString() ?? '',
        dob: person.profile.dob ?? '',
        sex: person.profile.sex ?? '',
        isActive: person.profile.isActive,
        workingStatus: person.profile.workingStatus,
        roleIds: person.roles.map((role) => role.id)
      });
      setRoleDraft(person.roles.map((role) => role.id));
      hydrated.current = selectedId;
    }
  }, [detail.data, selectedId]);
  const save = useMutation({
    mutationFn: saveStaff,
    onSuccess: () => {
      close();
      setNotice('Đã lưu thông tin nhân sự.');
      void client.invalidateQueries({ queryKey: prefix });
      void client.invalidateQueries({ queryKey: sessionKey });
    }
  });
  const action = useMutation({
    mutationFn: applyStaffAction,
    onSuccess: () => {
      const deleting = confirmation?.kind === 'delete';
      setConfirmation(undefined);
      if (deleting) close();
      setNotice('Đã cập nhật.');
      void client.invalidateQueries({ queryKey: prefix });
      void client.invalidateQueries({ queryKey: sessionKey });
    }
  });
  function close() {
    setSelectedId(undefined);
    setCreating(false);
    setErrors({});
    setFlagConfirmation(undefined);
    hydrated.current = undefined;
    save.reset();
  }
  function open(id?: string) {
    close();
    setNotice('');
    action.reset();
    if (id) {
      client.removeQueries({ queryKey: [...prefix, 'detail', id], exact: true });
      setSelectedId(id);
    } else {
      setCreating(true);
      setValues({
        ...emptyStaff,
        roleIds: roles.data?.roles.filter((role) => role.code === 'staff').map((role) => role.id) ?? []
      });
    }
  }
  const detailUser = detail.data;
  return {
    notice,
    filters,
    setFilter: (patch: Partial<StaffFilters>) => setFilters((value) => ({ ...value, ...patch, page: 1 })),
    items: list.data?.users ?? [],
    total: list.data?.total ?? 0,
    loading: list.isPending,
    refreshing: list.isFetching,
    error: list.isError ? dashboardErrorMessage(list.error) : undefined,
    refresh: () => {
      void client.invalidateQueries({ queryKey: prefix });
      void client.invalidateQueries({ queryKey: sessionKey });
      void client.invalidateQueries({ queryKey: ['roles', userId] });
    },
    previous: () => setFilters((v) => ({ ...v, page: Math.max(1, v.page - 1) })),
    next: () => {
      if (!list.isPlaceholderData) setFilters((v) => ({ ...v, page: v.page + 1 }));
    },
    hasPrevious: filters.page > 1,
    hasNext: !list.isPlaceholderData && filters.page * 20 < (list.data?.total ?? 0),
    open,
    close,
    dialogOpen: creating || Boolean(selectedId),
    creating,
    detail: detailUser,
    detailLoading: Boolean(selectedId) && detail.isPending,
    detailError: detail.isError ? dashboardErrorMessage(detail.error) : undefined,
    retryDetail: () => {
      void detail.refetch();
    },
    values,
    errors,
    update: (patch: Partial<StaffFormValues>) => {
      setValues((v) => ({ ...v, ...patch }));
      setErrors({});
    },
    roles: roles.data?.roles ?? [],
    rolesLoading: roles.isPending,
    rolesError: roles.isError ? dashboardErrorMessage(roles.error) : undefined,
    retryRoles: () => {
      void roles.refetch();
    },
    roleDraft,
    setRoleDraft,
    rolesChanged:
      JSON.stringify([...roleDraft].sort()) !== JSON.stringify(detailUser?.roles.map((role) => role.id).sort() ?? []),
    flagConfirmation,
    cancelFlagChange: () => {
      if (!save.isPending) setFlagConfirmation(undefined);
    },
    confirmFlagChange: () => {
      if (flagConfirmation && !save.isPending) save.mutate(flagConfirmation);
    },
    save: () => {
      const errors = staffFormErrors(values, creating);
      setErrors(errors);
      if (!Object.keys(errors).length && !save.isPending) {
        const input = { id: selectedId, values: { ...values } };
        if (values.isSuperAdmin !== (detailUser?.isSuperAdmin ?? false)) setFlagConfirmation(input);
        else save.mutate(input);
      }
    },
    saving: save.isPending || action.isPending,
    saveError: save.isError ? dashboardErrorMessage(save.error) : undefined,
    ask: (input: StaffConfirmation) => {
      action.reset();
      setConfirmation(input);
    },
    confirmation,
    cancelAction: () => {
      if (!action.isPending) setConfirmation(undefined);
    },
    confirmAction: () => {
      if (confirmation && !action.isPending) action.mutate(confirmation);
    },
    actionPending: action.isPending,
    actionError: action.isError ? dashboardErrorMessage(action.error) : undefined
  };
}
