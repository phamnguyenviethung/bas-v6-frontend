import { useWorkspaceAccess } from '@/shared/providers/workspace-access';
import { useRef, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { dashboardErrorMessage, dashboardErrorStatus } from '@/shared/services/error-message';
import {
  approveSelectedConfessions,
  changeConfessionStatus,
  groupConfessionsByDay
} from '../services/moderation.service';
import { moderationKey } from '../queries/keys';
import {
  BULK_APPROVAL_LIMIT,
  type ApprovalDialogModel,
  type ApprovalSortMode,
  type ModerationConfession,
  type RejectDialogModel
} from '../types';
import {
  approvalCopyState,
  buildApprovalTemplate,
  moveApprovalItem,
  selectedPendingConfessions,
  sortApprovalItems
} from '../services/approval-template.service';
import { useCopyText } from '@bas/ui/hooks/use-copy-text';
import { useModeration } from './use-moderation';

export function useApprovalQueue(userId: string) {
  const { canManageCfs } = useWorkspaceAccess();
  const model = useModeration(userId, { initialStatus: 'pending', editable: true });
  const client = useQueryClient();
  const [reviewItems, setReviewItems] = useState<ModerationConfession[] | null>(null);
  const [rejectTarget, setRejectTarget] = useState<ModerationConfession | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [rejectedShortId, setRejectedShortId] = useState<string>();
  const [startNumber, setStartNumber] = useState('1');
  const [sortMode, setSortMode] = useState<ApprovalSortMode>('oldest');
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [copyReminder, setCopyReminder] = useState(false);
  const submitting = useRef(false);
  const template = buildApprovalTemplate(reviewItems ?? [], startNumber);
  const clipboard = useCopyText(template.text);
  const copyState = approvalCopyState(copiedText, template.text);
  const [selection, setSelection] = useState<Set<string>>(() => new Set());
  const eligible = model.listReady
    ? model.items.filter((item) => item.status === 'pending').map((item) => item.id)
    : [];
  const selectedIds = new Set(eligible.filter((id) => selection.has(id)));
  const refresh = () => client.invalidateQueries({ queryKey: moderationKey(userId) });
  const revertMutation = useMutation({
    mutationFn: (id: string) => changeConfessionStatus({ id, status: 'pending', reason: 'Chuyển về chờ duyệt' }),
    onSuccess: async () => {
      await refresh();
    }
  });
  const revert = async (id: string) => {
    await revertMutation.mutateAsync(id);
  };
  const rejectMutation = useMutation({
    mutationFn: ({ id, reason }: { id: string; reason: string }) =>
      changeConfessionStatus({ id, status: 'rejected', reason }),
    onSuccess: async (_data, variables) => {
      setSelection((previous) => {
        if (!previous.has(variables.id)) return previous;
        const updated = new Set(previous);
        updated.delete(variables.id);
        return updated;
      });
      setRejectTarget(null);
      setRejectReason('');
      setRejectedShortId(variables.id.slice(0, 8));
      await refresh();
    },
    onError: async (error) => {
      if (dashboardErrorStatus(error) === 409) {
        await refresh();
      }
    }
  });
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
    Boolean(reviewItems) ||
    Boolean(rejectTarget) ||
    approval.isPending ||
    revertMutation.isPending ||
    rejectMutation.isPending ||
    Boolean(model.detail.editor?.saving);
  const canSelect = canManageCfs && !locked && !model.refreshing && model.listReady;

  function resetSelection(action?: () => void) {
    setSelection(new Set());
    setRejectedShortId(undefined);
    approval.reset();
    rejectMutation.reset();
    action?.();
  }

  const rejectDialog: RejectDialogModel = {
    open: rejectTarget !== null,
    shortId: rejectTarget ? rejectTarget.id.slice(0, 8) : '',
    excerpt: rejectTarget?.content.trim() ?? '',
    reason: rejectReason,
    setReason: setRejectReason,
    rejecting: rejectMutation.isPending,
    error: rejectMutation.isError
      ? dashboardErrorStatus(rejectMutation.error) === 409
        ? 'Trạng thái bài viết vừa thay đổi. Danh sách đã được làm mới.'
        : dashboardErrorMessage(rejectMutation.error)
      : undefined,
    close: () => {
      if (!rejectMutation.isPending) {
        setRejectTarget(null);
        setRejectReason('');
        rejectMutation.reset();
      }
    },
    confirm: () => {
      if (!canManageCfs || !rejectTarget || rejectMutation.isPending) return;
      rejectMutation.mutate({ id: rejectTarget.id, reason: rejectReason });
    }
  };

  function canConfirm() {
    return Boolean(
      canManageCfs && reviewItems?.length && !template.error && !approval.isPending && !submitting.current
    );
  }
  function submitApproval() {
    if (!canConfirm() || !reviewItems) return;
    submitting.current = true;
    setCopyReminder(false);
    approval.mutate(reviewItems.map((item) => item.id));
  }
  async function copyTemplate() {
    if (template.error || !reviewItems?.length) return false;
    const text = template.text;
    const copied = await clipboard.copy();
    if (copied) setCopiedText(text);
    return copied;
  }

  const dialog: ApprovalDialogModel = {
    open: reviewItems !== null,
    count: reviewItems?.length ?? 0,
    startNumber,
    setStartNumber,
    sortMode,
    setSortMode: (mode) => {
      if (approval.isPending || submitting.current) return;
      setSortMode(mode);
      setReviewItems((items) => (items ? sortApprovalItems(items, mode) : items));
    },
    move: (id, toIndex) => {
      if (!reviewItems || approval.isPending || submitting.current) return;
      const next = moveApprovalItem(reviewItems, id, toIndex);
      if (next === reviewItems) return;
      setReviewItems(next);
      setSortMode('custom');
    },
    entries: template.entries,
    validationError: template.error,
    copied: clipboard.copied,
    copyError: clipboard.copyError,
    copyState,
    copy: () => {
      void copyTemplate();
    },
    close: () => {
      if (!approval.isPending && !submitting.current) setReviewItems(null);
    },
    confirm: () => {
      if (!canConfirm()) return;
      if (copyState !== 'current') {
        setCopyReminder(true);
        return;
      }
      submitApproval();
    },
    copyReminder: copyReminder && copyState !== 'current',
    dismissCopyReminder: () => setCopyReminder(false),
    copyAndConfirm: () => {
      void copyTemplate().then((copied) => {
        if (copied) submitApproval();
      });
    },
    confirmWithoutCopy: submitApproval,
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
    rejectDialog,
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
      setRejectedShortId(undefined);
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
      setRejectedShortId(undefined);
      approval.reset();
      const ids = checked ? [...new Set([...selectedIds, ...eligible])].slice(0, BULK_APPROVAL_LIMIT) : [];
      setSelection(new Set(ids));
    },
    clearSelection: () => resetSelection(),
    revert,
    isReverting: revertMutation.isPending,
    openReject: (item: ModerationConfession) => {
      if (!canManageCfs || locked || item.status !== 'pending') return;
      setRejectedShortId(undefined);
      approval.reset();
      rejectMutation.reset();
      setRejectReason('');
      setRejectTarget(item);
    },
    rejectedShortId,
    approve: () => {
      if (!canSelect || !selectedIds.size) return;
      setRejectedShortId(undefined);
      approval.reset();
      setStartNumber('1');
      setSortMode('oldest');
      setCopiedText(null);
      setCopyReminder(false);
      setReviewItems(sortApprovalItems(selectedPendingConfessions(model.items, selectedIds), 'oldest'));
    },
    approvedCount: approval.isSuccess ? approval.data.approvedIds.length : 0,
    approvalError: approval.isError
      ? dashboardErrorStatus(approval.error) === 409
        ? 'Một số bài đã đổi trạng thái. Danh sách đã được làm mới, hãy chọn lại bài cần duyệt.'
        : dashboardErrorMessage(approval.error)
      : undefined
  };
}
