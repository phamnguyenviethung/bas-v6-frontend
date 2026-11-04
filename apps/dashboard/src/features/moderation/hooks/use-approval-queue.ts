import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { dashboardErrorMessage, dashboardErrorStatus } from '@/shared/services/error-message';
import { approveSelectedConfessions, groupConfessionsByDay } from '../services/moderation.service';
import { moderationKey } from '../queries/keys';
import { BULK_APPROVAL_LIMIT } from '../types';
import { useModeration } from './use-moderation';

export function useApprovalQueue(userId: string) {
  const model = useModeration(userId, { initialStatus: 'pending', editable: true });
  const client = useQueryClient();
  const [selection, setSelection] = useState<Set<string>>(() => new Set());
  const eligible = model.listReady
    ? model.items.filter((item) => item.status === 'pending').map((item) => item.id)
    : [];
  const selectedIds = new Set(eligible.filter((id) => selection.has(id)));
  const refresh = () => client.invalidateQueries({ queryKey: moderationKey(userId) });
  const approval = useMutation({
    mutationFn: approveSelectedConfessions,
    onSuccess: async () => {
      setSelection(new Set());
      await refresh();
    },
    onError: async (error) => {
      if (dashboardErrorStatus(error) === 409) {
        setSelection(new Set());
        await refresh();
      }
    }
  });
  const locked = approval.isPending || Boolean(model.detail.editor?.saving);
  const canSelect = !locked && !model.refreshing && model.listReady;

  function resetSelection(action?: () => void) {
    setSelection(new Set());
    approval.reset();
    action?.();
  }

  return {
    ...model,
    days: groupConfessionsByDay(model.items),
    setSearch: (value: string) => resetSelection(() => model.setSearch(value)),
    setStatus: (value: string) => resetSelection(() => model.setStatus(value)),
    selectedIds,
    eligibleCount: eligible.length,
    selectionFull: selectedIds.size >= BULK_APPROVAL_LIMIT,
    canSelect,
    locked,
    approving: approval.isPending,
    toggle: (id: string, checked: boolean) => {
      if (!canSelect || !eligible.includes(id)) return;
      approval.reset();
      setSelection((previous) => {
        const updated = new Set(eligible.filter((candidate) => previous.has(candidate)));
        if (checked && updated.size < BULK_APPROVAL_LIMIT) updated.add(id);
        if (!checked) updated.delete(id);
        return updated;
      });
    },
    selectAll: (checked: boolean) => {
      if (!canSelect) return;
      approval.reset();
      const ids = checked ? [...new Set([...selectedIds, ...eligible])].slice(0, BULK_APPROVAL_LIMIT) : [];
      setSelection(new Set(ids));
    },
    clearSelection: () => resetSelection(),
    approve: () => {
      if (canSelect && selectedIds.size) approval.mutate([...selectedIds]);
    },
    approvedCount: approval.isSuccess ? approval.data.approvedIds.length : 0,
    approvalError: approval.isError
      ? dashboardErrorStatus(approval.error) === 409
        ? 'Một số bài đã đổi trạng thái. Danh sách đã được làm mới, hãy chọn lại bài cần duyệt.'
        : dashboardErrorMessage(approval.error)
      : undefined
  };
}
