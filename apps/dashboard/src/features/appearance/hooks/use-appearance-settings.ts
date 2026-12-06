import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { publicConfessionsUrl } from '@/shared/config/public-env';
import { dashboardErrorMessage } from '@/shared/services/error-message';
import { useDashboardAppearance } from '@/shared/theme/theme-provider';
import { appearanceKey, appearanceOptions } from '../queries/appearance';
import { resolvedAppearanceKey } from '../queries/theme-schedules';
import { appearanceEqual, previewUrl, saveAppearance } from '../services/appearance.service';
import { loadResolvedAppearance } from '../services/theme-schedule.service';
import { usePreviewFrame } from './use-preview-frame';
import { defaultAppearance, type Appearance, type AppearanceModel, type AppearanceTarget } from '../types';

export function useAppearanceSettings(userId: string, target: AppearanceTarget): AppearanceModel {
  const client = useQueryClient();
  const { applyAppearance } = useDashboardAppearance();
  const query = useQuery(appearanceOptions(userId, target));
  const [draft, setDraft] = useState<Appearance>();
  const [mode, setMode] = useState<'light' | 'dark'>('light');
  const [mobile, setMobile] = useState(false);
  const preview = usePreviewFrame(target, mobile, query.isPending);

  const [notice, setNotice] = useState('');
  const values = draft ?? query.data ?? defaultAppearance;

  const mutation = useMutation({
    mutationFn: (next: Appearance) => saveAppearance(target, next),
    onSuccess: async (record) => {
      client.setQueryData(appearanceKey(userId, target), record);
      setDraft(undefined);
      // A running schedule keeps priority over the default, so apply what visitors actually see.
      const resolved = await client
        .fetchQuery({ queryKey: resolvedAppearanceKey(target), queryFn: () => loadResolvedAppearance(target) })
        .catch(() => undefined);
      if (target === 'dashboard' && resolved) {
        applyAppearance({
          themeId: resolved.themeId,
          decorEnabled: resolved.decorEnabled,
          effectsEnabled: resolved.effectsEnabled
        });
      }
      const app = target === 'dashboard' ? 'Dashboard' : 'Confessions';
      setNotice(
        resolved?.source === 'schedule'
          ? `Đã lưu theme mặc định cho ${app}. Lịch theme đang chạy nên theme mặc định sẽ hiển thị khi lịch kết thúc.`
          : `Đã áp dụng giao diện cho ${app}.`
      );
    }
  });

  const change = (next: Appearance) => {
    setDraft(next);
    setNotice('');
    mutation.reset();
  };

  return {
    target,
    values,
    previewRef: preview.ref,
    previewStyle: preview.style,
    loading: query.isPending,
    saving: mutation.isPending,
    dirty: Boolean(query.data && !appearanceEqual(values, query.data)),
    updatedAt: query.data?.updatedAt,
    error: mutation.isError
      ? dashboardErrorMessage(mutation.error)
      : query.isError
        ? dashboardErrorMessage(query.error)
        : undefined,
    notice,
    previewMode: mode,
    previewMobile: mobile,
    previewUrl: target === 'confessions' ? previewUrl(publicConfessionsUrl, values, mode) : undefined,
    chooseTheme: (themeId) => change({ themeId, decorEnabled: true, effectsEnabled: themeId !== 'default' }),
    setDecor: (decorEnabled) =>
      change({ ...values, decorEnabled, effectsEnabled: decorEnabled && values.effectsEnabled }),
    setEffects: (effectsEnabled) => change({ ...values, effectsEnabled }),
    setPreviewMode: setMode,
    setPreviewMobile: setMobile,
    save: () =>
      mutation.mutate({
        themeId: values.themeId,
        decorEnabled: values.decorEnabled,
        effectsEnabled: values.effectsEnabled
      }),
    reset: () => {
      setNotice('');
      mutation.mutate(defaultAppearance);
    },
    retry: () => {
      void query.refetch();
    }
  };
}
