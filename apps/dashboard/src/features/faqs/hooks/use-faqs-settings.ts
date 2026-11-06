import { useRef, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useBlocker } from '@tanstack/react-router';
import { dashboardErrorMessage, dashboardErrorStatus } from '@/shared/services/error-message';
import { faqsKey, faqsOptions } from '../queries/faqs';
import { loadFaqs, moveFaq, newFaq, saveFaqs, validateFaqs } from '../services/faq.service';
import type { FaqItem, FaqRecord, FaqsModel, FaqValues } from '../types';

export function useFaqsSettings(userId: string): FaqsModel {
  const client = useQueryClient();
  const query = useQuery(faqsOptions(userId));
  const [draft, setDraft] = useState<FaqValues>();
  const [selectedId, setSelectedId] = useState<string>();
  const [deletingId, setDeletingId] = useState<string>();
  const [notice, setNotice] = useState('');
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
      setNotice('Đã cập nhật FAQ trên Confessions.');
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
    setNotice('');
    setFieldErrors({});
  };
  const selected = items.find((item) => item.id === selectedId) ?? items[0];
  const save = (revision = values?.revision) => {
    if (saving.current || revision === undefined || !dirty) return;
    const errors = validateFaqs(items);
    setFieldErrors(errors);
    if (Object.keys(errors).length) {
      setSelectedId(items.find((item) => errors[`${item.id}:question`] || errors[`${item.id}:answer`])?.id);
      return;
    }
    saving.current = true;
    mutation.mutate({ revision, items });
  };
  const reset = () => {
    if (saving.current) return;
    setDraft(undefined);
    setComparison(undefined);
    setFieldErrors({});
    setNotice('');
    mutation.reset();
    latest.reset();
  };
  const conflict = mutation.isError && dashboardErrorStatus(mutation.error) === 409;
  return {
    items,
    selected,
    select: setSelectedId,
    loading: query.isPending,
    saving: mutation.isPending,
    dirty,
    fieldErrors,
    notice,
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
