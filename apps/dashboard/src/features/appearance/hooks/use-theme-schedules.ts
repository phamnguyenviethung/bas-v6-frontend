import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { dashboardErrorMessage, dashboardErrorStatus } from '@/shared/services/error-message';
import { useDashboardAppearance } from '@/shared/theme/theme-provider';
import {
  resolvedAppearanceKey,
  resolvedAppearanceOptions,
  schedulesKey,
  schedulesOptions
} from '../queries/theme-schedules';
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
import type { ScheduleDraft, ScheduleFieldError, ThemeSchedulesModel } from '../types';

export function useThemeSchedules(userId: string): ThemeSchedulesModel {
  const client = useQueryClient();
  const { applyAppearance } = useDashboardAppearance();
  const [showEnded, setShowEnded] = useState(false);
  const schedules = useQuery(schedulesOptions(userId, showEnded));
  const resolved = useQuery(resolvedAppearanceOptions('dashboard'));

  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string>();
  const [draft, setDraft] = useState<ScheduleDraft>(() => emptyDraft());
  const [fieldError, setFieldError] = useState<ScheduleFieldError>();
  const [pendingDeleteId, setPendingDeleteId] = useState<string>();

  const refresh = async () => {
    await Promise.all([
      client.invalidateQueries({ queryKey: schedulesKey(userId) }),
      client.invalidateQueries({ queryKey: resolvedAppearanceKey('confessions') }),
      client.invalidateQueries({ queryKey: resolvedAppearanceKey('dashboard') })
    ]);
    const next = client.getQueryData(resolvedAppearanceOptions('dashboard').queryKey);
    if (next)
      applyAppearance({ themeId: next.themeId, decorEnabled: next.decorEnabled, effectsEnabled: next.effectsEnabled });
  };

  const save = useMutation({
    mutationFn: (values: ScheduleDraft) => saveSchedule(values, editingId),
    onSuccess: async () => {
      setEditorOpen(false);
      await refresh();
    }
  });
  const remove = useMutation({
    mutationFn: (id: string) => removeSchedule(id),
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
      setLabel: (label) => change({ ...draft, label }),
      setRange: (range) => change({ ...draft, ...range }),
      chooseTheme: (themeId) => change({ ...draft, themeId, decorEnabled: true, effectsEnabled: themeId !== 'default' }),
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
