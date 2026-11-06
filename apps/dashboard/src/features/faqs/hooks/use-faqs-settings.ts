import { useEffect, useRef, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from '@bas/ui/components/ui/sonner';
import { useBlocker } from '@tanstack/react-router';
import { dashboardErrorMessage, dashboardErrorStatus } from '@/shared/services/error-message';
import { faqsKey, faqsOptions } from '../queries/faqs';
import { filterFaqs, loadFaqs, moveFaq, newFaq, saveFaqs, validateFaqs } from '../services/faq.service';
import type { FaqItem, FaqRecord, FaqsModel, FaqValues } from '../types';

export function useFaqsSettings(userId: string): FaqsModel {
  const client = useQueryClient();
  const query = useQuery(faqsOptions(userId));
  const [draft, setDraft] = useState<FaqValues>();
  const [selectedId, setSelectedId] = useState<string>();
  const [deletingId, setDeletingId] = useState<string>();
  const [search, setSearch] = useState('');
  const [focusRequest, setFocusRequest] = useState({ id: 0, invalid: false });
  const focus = (invalid = false) => setFocusRequest((value) => ({ id: value.id + 1, invalid }));
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [comparison, setComparison] = useState<FaqRecord>();
  const saving = useRef(false);
  const values = draft ?? query.data;
  const items = values?.items ?? [];
  const dirty = Boolean(draft && query.data && JSON.stringify(draft.items) !== JSON.stringify(query.data.items));
  const blocker = useBlocker({
    shouldBlockFn: () => dirty || saving.current,
    enableBeforeUnload: dirty,
    withResolver: true
  });
  const mutation = useMutation({
    mutationFn: saveFaqs,
    onSuccess: (record) => {
      client.setQueryData(faqsKey(userId), record);
      setDraft(undefined);
      setComparison(undefined);
      setFieldErrors({});
      toast.success('Đã cập nhật FAQ trên Confessions.');
    },
    onError: () => setComparison(undefined),
    onSettled: () => {
      saving.current = false;
    }
  });
  const latest = useMutation({ mutationFn: () => loadFaqs(), onSuccess: setComparison });
  const update = (next: FaqItem[]) => {
    if (!values || saving.current || JSON.stringify(values.items) === JSON.stringify(next)) return;
    setDraft({ revision: values.revision, items: next });
    setFieldErrors({});
  };
  const selected = items.find((item) => item.id === selectedId) ?? items[0];
  const save = (revision = values?.revision) => {
    if (saving.current || revision === undefined || !dirty) return;
    const errors = validateFaqs(items);
    setFieldErrors(errors);
    if (Object.keys(errors).length) {
      setSearch('');
      focus(true);
      setSelectedId(items.find((item) => errors[`${item.id}:question`] || errors[`${item.id}:answer`])?.id);
      return;
    }
    saving.current = true;
    mutation.mutate({ revision, items });
  };
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === 's' &&
        !document.querySelector('[role="alertdialog"]')
      ) {
        event.preventDefault();
        if (!mutation.isError || dashboardErrorStatus(mutation.error) !== 409) save();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [save, mutation.isError, mutation.error]);
  const reset = () => {
    if (saving.current) return;
    setDraft(undefined);
    setComparison(undefined);
    setFieldErrors({});
    mutation.reset();
    latest.reset();
  };
  const conflict = mutation.isError && dashboardErrorStatus(mutation.error) === 409;
  return {
    items,
    selected,
    select: (id) => {
      setSelectedId(id);
      focus();
    },
    loading: query.isPending,
    saving: mutation.isPending,
    dirty,
    fieldErrors,
    search,
    setSearch,
    filteredItems: filterFaqs(items, search),
    selectedPosition: items.findIndex((entry) => entry.id === selected?.id),
    visibleCount: items.filter((entry) => entry.visible).length,
    focusRequest,
    updatedAt: query.data?.updatedAt,
    error: conflict
      ? 'FAQ đã thay đổi ở nơi khác. Bản đang soạn của bạn vẫn được giữ lại.'
      : mutation.isError
        ? dashboardErrorMessage(mutation.error)
        : latest.isError
          ? dashboardErrorMessage(latest.error)
          : query.isError
            ? dashboardErrorMessage(query.error)
            : undefined,
    add: () => {
      const item = newFaq();
      update([...items, item]);
      setSelectedId(item.id);
      setSearch('');
      focus();
    },
    change: (item) => update(items.map((old) => (old.id === item.id ? item : old))),
    move: (id, direction) => update(moveFaq(items, id, direction)),
    askDelete: setDeletingId,
    deleting: items.find((item) => item.id === deletingId),
    cancelDelete: () => setDeletingId(undefined),
    confirmDelete: () => {
      update(items.filter((item) => item.id !== deletingId));
      setDeletingId(undefined);
    },
    save: () => save(),
    reset,
    retry: () => {
      void query.refetch();
    },
    conflict,
    comparison,
    comparing: latest.isPending,
    loadLatest: () => latest.mutate(),
    useLatest: () => {
      if (!comparison || saving.current) return;
      client.setQueryData(faqsKey(userId), comparison);
      reset();
    },
    replaceLatest: () => {
      if (comparison) save(comparison.revision);
    },
    blocked: blocker.status === 'blocked',
    leave: () => blocker.proceed?.(),
    stay: () => blocker.reset?.()
  };
}
