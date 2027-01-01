import { useWorkspaceAccess } from '@/shared/providers/workspace-access';
import { useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { categoriesOptions } from '@/features/categories';
import { dashboardErrorMessage } from '@/shared/services/error-message';
import {
  saveConfessionCategories,
  requestClassification,
  classificationPending,
  toggleCategoryId
} from '../services/classification.service';
import { moderationKey } from '../queries/keys';
import type { ClassificationEditorModel, ModerationConfession } from '../types';
export function useClassificationEditor(
  userId: string,
  item: ModerationConfession | undefined,
  enabled: boolean
): ClassificationEditorModel {
  const { canManageCfs } = useWorkspaceAccess();
  enabled = enabled && canManageCfs;
  const client = useQueryClient();
  const categories = useQuery({ ...categoriesOptions(userId), enabled: enabled && Boolean(item) });
  const [selected, setSelected] = useState<string[]>([]);
  const [dirty, setDirty] = useState(false);
  const [confirmRetry, setConfirmRetry] = useState(false);
  const [notice, setNotice] = useState('');
  const refresh = () => client.invalidateQueries({ queryKey: moderationKey(userId) });
  const save = useMutation({
    mutationFn: saveConfessionCategories,
    onSuccess: async () => {
      setDirty(false);
      setNotice('Đã lưu danh mục thủ công.');
      await refresh();
    }
  });
  const retry = useMutation({
    mutationFn: requestClassification,
    onSuccess: async () => {
      setConfirmRetry(false);
      setDirty(false);
      setNotice('Đã yêu cầu AI phân loại lại.');
      await refresh();
    }
  });
  const id = item?.id;
  const categorySignature = JSON.stringify(item?.categories.map((category) => category.id).sort() ?? []);
  useEffect(() => {
    setSelected(JSON.parse(categorySignature) as string[]);
    setDirty(false);
    setConfirmRetry(false);
    setNotice('');
    save.reset();
    retry.reset();
  }, [id]);
  useEffect(() => {
    if (!dirty) setSelected(JSON.parse(categorySignature) as string[]);
  }, [categorySignature, dirty]);
  const options = [...(categories.data ?? [])];
  for (const category of item?.categories ?? [])
    if (!options.some((option) => option.id === category.id))
      options.push({
        ...category,
        description: null,
        icon: category.icon ?? null,
        color: category.color ?? null,
        style: category.style ?? null,
        createdAt: '',
        updatedAt: ''
      });
  return {
    options: options.filter(
      (category) =>
        category.isActive ||
        selected.includes(category.id) ||
        item?.categories.some((existing) => existing.id === category.id)
    ),
    selected,
    toggle: (id, checked) => {
      setSelected((current) => toggleCategoryId(current, id, checked));
      setDirty(true);
      setNotice('');
    },
    loading: categories.isPending,
    loadError: categories.isError ? dashboardErrorMessage(categories.error) : undefined,
    reload: () => {
      void categories.refetch();
    },
    saving: save.isPending || retry.isPending,
    changed: dirty,
    notice,
    error: save.isError
      ? dashboardErrorMessage(save.error)
      : retry.isError
        ? dashboardErrorMessage(retry.error)
        : undefined,
    save: () => {
      if (enabled && item && dirty && !save.isPending && !retry.isPending)
        save.mutate({ id: item.id, categoryIds: selected });
    },
    reset: () => {
      setSelected(JSON.parse(categorySignature) as string[]);
      setDirty(false);
      save.reset();
    },
    canRetry: enabled && Boolean(item) && !classificationPending(item),
    confirmRetry,
    askRetry: () => {
      if (!enabled) return;
      retry.reset();
      setConfirmRetry(true);
    },
    cancelRetry: () => {
      if (!retry.isPending) setConfirmRetry(false);
    },
    retry: () => {
      if (enabled && item && !save.isPending && !retry.isPending && !classificationPending(item)) retry.mutate(item.id);
    }
  };
}
