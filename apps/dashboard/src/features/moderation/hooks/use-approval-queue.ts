import { useWorkspaceAccess } from '@/shared/providers/workspace-access';
import { useRef, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { dashboardErrorMessage, dashboardErrorStatus } from '@/shared/services/error-message';
import { approveSelectedConfessions, changeConfessionStatus, groupConfessionsByDay } from '../services/moderation.service';
import { moderationKey } from '../queries/keys';
import { BULK_APPROVAL_LIMIT, type ApprovalDialogModel, type ModerationConfession } from '../types';
import { buildApprovalTemplate, selectedPendingConfessions } from '../services/approval-template.service';
import { useCopyText } from '@bas/ui/hooks/use-copy-text';
import { useModeration } from './use-moderation';

export function useApprovalQueue(userId: string) {
  const { canManageCfs } = useWorkspaceAccess();
  const model = useModeration(userId, { initialStatus: 'pending', editable: true });
  const client = useQueryClient();
  const [reviewItems, setReviewItems] = useState<ModerationConfession[] | null>(null);
  const [startNumber, setStartNumber] = useState('1');
  const submitting = useRef(false);
  const template = buildApprovalTemplate(reviewItems ?? [], startNumber);
  const clipboard = useCopyText(template.text);
  const [selection, setSelection] = useState<Set<string>>(() => new Set());
  const eligible = model.listReady
    ? model.items.filter((item) => item.status === 'pending').map((item) => item.id)
    : [];
  const selectedIds = new Set(eligible.filter((id) => selection.has(id)));
  const refresh = () => client.invalidateQueries({ queryKey: moderationKey(userId) });
  const revertMutation = useMutation({
    mutationFn: (id: string) =>
      changeConfessionStatus({ id, status: 'pending', reason: 'Chuyển về chờ duyệt' }),
    onSuccess: async () => {
      await refresh();
    }
  });
  const revert = async (id: string) => {
    await revertMutation.mutateAsync(id);
  };
  const approval = useMutation({
    mutationFn: approveSelectedConfessions,
    onSuccess: async () => {
      setSelection(new Set());
      setReviewItems(null);
      await refresh();
    },
    onError: async (error) => {
      if (dashboardErrorStatus(error) === 409) {
        setSelection(new Set());
        setReviewItems(null);
        await refresh();
      }
    },
    onSettled: () => {
      submitting.current = false;
    }
  });
  const locked =
    Boolean(reviewItems) || approval.isPending || revertMutation.isPending || Boolean(model.detail.editor?.saving);
  const canSelect = canManageCfs && !locked && !model.refreshing && model.listReady;

  function resetSelection(action?: () => void) {
    setSelection(new Set());
    approval.reset();
    action?.();
  }

  const dialog: ApprovalDialogModel = {
    open: reviewItems !== null,
    count: reviewItems?.length ?? 0,
    startNumber,
    setStartNumber,
    entries: template.entries,
    validationError: template.error,
    copied: clipboard.copied,
    copyError: clipboard.copyError,
    copy: () => {
      if (!template.error && reviewItems?.length) void clipboard.copy();
    },
    close: () => {
      if (!approval.isPending && !submitting.current) setReviewItems(null);
    },
    confirm: () => {
      if (!canManageCfs || !reviewItems?.length || template.error || approval.isPending || submitting.current) return;
      submitting.current = true;
      approval.mutate(reviewItems.map((item) => item.id));
    },
    approving: approval.isPending,
    error:
      approval.isError && dashboardErrorStatus(approval.error) !== 409
        ? dashboardErrorMessage(approval.error)
        : undefined
  };

  return {
    ...model,
    canManageCfs,
    approvalDialog: dialog,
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
    revert,
    isReverting: revertMutation.isPending,
    approve: () => {
      if (!canSelect || !selectedIds.size) return;
      approval.reset();
      setStartNumber('1');
      setReviewItems(selectedPendingConfessions(model.items, selectedIds));
    },
    approvedCount: approval.isSuccess ? approval.data.approvedIds.length : 0,
    approvalError: approval.isError
      ? dashboardErrorStatus(approval.error) === 409
        ? 'Một số bài đã đổi trạng thái. Danh sách đã được làm mới, hãy chọn lại bài cần duyệt.'
        : dashboardErrorMessage(approval.error)
      : undefined
  };
}
