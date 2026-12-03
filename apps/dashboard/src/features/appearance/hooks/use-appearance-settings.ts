import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { publicConfessionsUrl } from '@/shared/config/public-env';
import { dashboardErrorMessage } from '@/shared/services/error-message';
import { useDashboardAppearance } from '@/shared/theme/theme-provider';
import { appearanceKey, appearanceOptions } from '../queries/appearance';
import { appearanceEqual, previewUrl, saveAppearance } from '../services/appearance.service';
import { defaultAppearance, type Appearance, type AppearanceModel, type AppearanceTarget } from '../types';

export function useAppearanceSettings(userId: string, target: AppearanceTarget): AppearanceModel {
  const client = useQueryClient();
  const { applyAppearance } = useDashboardAppearance();
  const query = useQuery(appearanceOptions(userId, target));
  const [draft, setDraft] = useState<Appearance>();
  const [mode, setMode] = useState<'light' | 'dark'>('light');
  const [mobile, setMobile] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);
  const [frameWidth, setFrameWidth] = useState(0);

  useEffect(() => {
    const node = previewRef.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setFrameWidth(entry.contentRect.width);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [query.isPending]);

  const previewWidth = mobile ? 390 : 1104;
  const scale = Math.min(1, frameWidth / previewWidth || 1);
  const previewHeight = target === 'dashboard' ? 620 : 740;
  const previewStyle = {
    '--preview-width': `${previewWidth}px`,
    '--preview-scale': scale,
    '--preview-height': `${previewHeight / scale}px`,
    '--preview-viewport-height': `${previewHeight}px`
  } as CSSProperties;

  const [notice, setNotice] = useState('');
  const values = draft ?? query.data ?? defaultAppearance;

  const mutation = useMutation({
    mutationFn: (next: Appearance) => saveAppearance(target, next),
    onSuccess: (record) => {
      client.setQueryData(appearanceKey(userId, target), record);
      setDraft(undefined);
      if (target === 'dashboard') {
        applyAppearance({
          themeId: record.themeId,
          decorEnabled: record.decorEnabled,
          effectsEnabled: record.effectsEnabled
        });
      }
      setNotice(
        target === 'dashboard' ? 'Đã áp dụng giao diện cho Dashboard.' : 'Đã áp dụng giao diện cho Confessions.'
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
    previewRef,
    previewStyle,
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
    chooseTheme: (themeId) => change({ themeId, decorEnabled: true, effectsEnabled: themeId === 'xmas' }),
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
