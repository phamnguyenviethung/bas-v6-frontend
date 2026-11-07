import { useEffect, useRef, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { dashboardErrorMessage } from '@/shared/services/error-message';
import { sessionKey } from '@/features/auth';
import { loadStaffDetail, removeStaff, saveStaff, staffFormErrors } from '../services/staff.service';
import { emptyStaff, type StaffFormValues } from '../types';

export function useStaffEditor(currentUserId: string, targetId?: string) {
  const client = useQueryClient();
  const navigate = useNavigate();
  const prefix = ['staff', currentUserId];
  const creating = !targetId;
  const [values, setValues] = useState<StaffFormValues>(emptyStaff);
  const [errors, setErrors] = useState<Partial<Record<keyof StaffFormValues, string>>>({});
  const [notice, setNotice] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const hydrated = useRef<string | undefined>(undefined);
  const detail = useQuery({
    queryKey: [...prefix, 'detail', targetId],
    queryFn: ({ signal }) => loadStaffDetail(targetId!, signal),
    enabled: Boolean(targetId)
  });
  useEffect(() => {
    const person = detail.data;
    if (!person || hydrated.current === person.id) return;
    hydrated.current = person.id;
    setValues({
      name: person.name,
      nickname: person.profile.nickname ?? '',
      email: person.email,
      password: '',
      generation: person.profile.generation?.toString() ?? '',
      dob: person.profile.dob ?? '',
      sex: person.profile.sex ?? '',
      isActive: person.profile.isActive,
      workingStatus: person.profile.workingStatus
    });
  }, [detail.data]);
  const save = useMutation({
    mutationFn: saveStaff,
    onSuccess: async (result) => {
      void client.invalidateQueries({ queryKey: prefix });
      void client.invalidateQueries({ queryKey: sessionKey });
      if (creating) {
        await navigate({ to: '/staff/$userId/access', params: { userId: result.user.id } });
      } else {
        hydrated.current = undefined;
        setNotice('Đã lưu thông tin nhân sự.');
      }
    }
  });
  const remove = useMutation({
    mutationFn: removeStaff,
    onSuccess: async () => {
      void client.invalidateQueries({ queryKey: prefix });
      await navigate({ to: '/staff' });
    }
  });
  const own = targetId === currentUserId;
  return {
    creating,
    own,
    user: detail.data,
    loading: Boolean(targetId) && detail.isPending,
    error: detail.isError ? dashboardErrorMessage(detail.error) : undefined,
    retry: () => {
      void detail.refetch();
    },
    values,
    errors,
    notice,
    update: (patch: Partial<StaffFormValues>) => {
      setValues((v) => ({ ...v, ...patch }));
      setErrors({});
      setNotice('');
    },
    save: () => {
      const found = staffFormErrors(values, creating);
      setErrors(found);
      if (!Object.keys(found).length && !save.isPending) save.mutate({ id: targetId, values });
    },
    saving: save.isPending,
    saveError: save.isError ? dashboardErrorMessage(save.error) : undefined,
    confirmDelete,
    askDelete: () => {
      remove.reset();
      setConfirmDelete(true);
    },
    cancelDelete: () => {
      if (!remove.isPending) setConfirmDelete(false);
    },
    deleteAccount: () => {
      if (targetId && !own && !remove.isPending) remove.mutate(targetId);
    },
    deleting: remove.isPending,
    deleteError: remove.isError ? dashboardErrorMessage(remove.error) : undefined
  };
}
