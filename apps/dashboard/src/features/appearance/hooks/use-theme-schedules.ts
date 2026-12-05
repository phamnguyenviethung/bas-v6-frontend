import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { publicConfessionsUrl } from '@/shared/config/public-env';
import { dashboardErrorMessage, dashboardErrorStatus } from '@/shared/services/error-message';
import { useDashboardAppearance } from '@/shared/theme/theme-provider';
import {
  resolvedAppearanceKey,
  resolvedAppearanceOptions,
  schedulesKey,
  schedulesOptions
} from '../queries/theme-schedules';
import { previewUrl } from '../services/appearance.service';
import {
  describeCurrent,
  draftFromSchedule,
  emptyDraft,
  presentSchedule,
  removeSchedule,
  saveSchedule,
  scheduleConflictMessage,
  sortSchedules,
  validateDraft
} from '../services/theme-schedule.service';
import type { AppearanceTarget, ScheduleDraft, ScheduleFieldError, ThemeSchedulesModel } from '../types';
import { usePreviewFrame } from './use-preview-frame';

export function useThemeSchedules(userId: string, target: AppearanceTarget): ThemeSchedulesModel {
  const client = useQueryClient();
  const { applyAppearance } = useDashboardAppearance();
  const [showEnded, setShowEnded] = useState(false);
  const schedules = useQuery(schedulesOptions(userId, target, showEnded));
  const resolved = useQuery(resolvedAppearanceOptions(target));

  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string>();
  const [draft, setDraft] = useState<ScheduleDraft>(() => emptyDraft());
  const [fieldError, setFieldError] = useState<ScheduleFieldError>();
  const [pendingDeleteId, setPendingDeleteId] = useState<string>();
  const preview = usePreviewFrame(target, false, editorOpen, 300);

  const refresh = async () => {
    await Promise.all([
      client.invalidateQueries({ queryKey: schedulesKey(userId, target) }),
      client.invalidateQueries({ queryKey: resolvedAppearanceKey(target) })
    ]);
    if (target !== 'dashboard') return;
    const next = client.getQueryData(resolvedAppearanceOptions(target).queryKey);
    if (next)
      applyAppearance({ themeId: next.themeId, decorEnabled: next.decorEnabled, effectsEnabled: next.effectsEnabled });
  };

  const save = useMutation({
    mutationFn: (values: ScheduleDraft) => saveSchedule(target, values, editingId),
    onSuccess: async () => {
      setEditorOpen(false);
      await refresh();
    }
  });
  const remove = useMutation({
    mutationFn: (id: string) => removeSchedule(target, id),
    onSuccess: async () => {
      setPendingDeleteId(undefined);
      await refresh();
    }
  });

  const list = schedules.data ?? [];
  const now = Date.now();
  const items = sortSchedules(
    list.map((item) => presentSchedule(item, now)),
    list
  );
  const change = (next: ScheduleDraft) => {
    setDraft(next);
    setFieldError(undefined);
    save.reset();
  };
  const titleOf = (id: string) => items.find((item) => item.id === id)?.title ?? 'lịch này';

  return {
    target,
    loading: schedules.isPending,
    error: schedules.isError ? dashboardErrorMessage(schedules.error) : undefined,
    items,
    showEnded,
    current: resolved.data ? describeCurrent(resolved.data) : undefined,
    pendingDelete: pendingDeleteId ? { id: pendingDeleteId, title: titleOf(pendingDeleteId) } : undefined,
    deleting: remove.isPending,
    deleteError: remove.isError ? dashboardErrorMessage(remove.error) : undefined,
    setShowEnded,
    create: () => {
      setEditingId(undefined);
      change(emptyDraft());
      setEditorOpen(true);
    },
    edit: (id) => {
      const schedule = list.find((item) => item.id === id);
      if (!schedule) return;
      setEditingId(id);
      change(draftFromSchedule(schedule));
      setEditorOpen(true);
    },
    askDelete: (id) => {
      remove.reset();
      setPendingDeleteId(id);
    },
    cancelDelete: () => {
      if (!remove.isPending) setPendingDeleteId(undefined);
    },
    confirmDelete: () => {
      if (pendingDeleteId && !remove.isPending) remove.mutate(pendingDeleteId);
    },
    retry: () => {
      void schedules.refetch();
    },
    editor: {
      open: editorOpen,
      editing: Boolean(editingId),
      values: draft,
      saving: save.isPending,
      error: save.isError
        ? dashboardErrorStatus(save.error) === 409
          ? scheduleConflictMessage(save.error)
          : dashboardErrorMessage(save.error)
        : undefined,
      fieldError,
      previewRef: preview.ref,
      previewStyle: preview.style,
      previewUrl: target === 'confessions' ? previewUrl(publicConfessionsUrl, draft, 'light') : undefined,
      setLabel: (label) => change({ ...draft, label }),
      setRange: (range) => change({ ...draft, ...range }),
      chooseTheme: (themeId) => change({ ...draft, themeId, decorEnabled: true, effectsEnabled: themeId === 'xmas' }),
      setDecor: (decorEnabled) =>
        change({ ...draft, decorEnabled, effectsEnabled: decorEnabled && draft.effectsEnabled }),
      setEffects: (effectsEnabled) => change({ ...draft, effectsEnabled }),
      close: () => {
        if (!save.isPending) setEditorOpen(false);
      },
      save: () => {
        if (save.isPending) return;
        const invalid = validateDraft(draft, Boolean(editingId));
        if (invalid) {
          setFieldError(invalid);
          return;
        }
        save.mutate(draft);
      }
    }
  };
}
