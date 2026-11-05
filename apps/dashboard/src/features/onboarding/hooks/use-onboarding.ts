import { isAvatarStyle } from '@/shared/config/avatar-catalog';
import { useEffect, useRef, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { dashboardErrorMessage, dashboardErrorStatus } from '@/shared/services/error-message';
import type { DashboardUser } from '@/shared/types';
import {
  avatarFileError,
  avatarUrl,
  initialOnboardingValues,
  onboardingErrors,
  saveOnboarding,
  saveAccountProfile,
  vietnamToday,
  type UploadedAvatar
} from '../services/onboarding.service';
import type { AvatarStyle, OnboardingErrors, OnboardingModel, OnboardingUser, OnboardingValues } from '../types';

export function useOnboarding(
  user: OnboardingUser,
  onCompleted: (user: DashboardUser) => Promise<void>,
  mode: 'onboarding' | 'account' = 'onboarding'
): OnboardingModel {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState(() => initialOnboardingValues(user));
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<OnboardingErrors>({});
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
    if (step > 0)
      headingRef.current?.scrollIntoView({
        block: 'nearest',
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
      });
  }, [step]);
  useEffect(() => {
    if (Object.values(errors).some(Boolean))
      formRef.current?.querySelector<HTMLElement>('[aria-invalid=true]')?.focus();
  }, [errors]);
  const [fileError, setFileError] = useState<string>();
  const [previewUrl, setPreviewUrl] = useState<string>();
  const [avatarTab, setAvatarTab] = useState<'library' | 'upload'>('library');
  const [style, setStyle] = useState<AvatarStyle>('notionists');
  const [seeds, setSeeds] = useState(() =>
    Array.from({ length: 12 }, (_, index) =>
      index === 0 && values.avatar.kind === 'dicebear' ? values.avatar.seed : crypto.randomUUID()
    )
  );
  const [phase, setPhase] = useState<'uploading' | 'saving'>('saving');
  const uploaded = useRef<UploadedAvatar | undefined>(undefined);
  const submitting = useRef(false);
  const file = values.avatar.kind === 'upload' ? values.avatar.file : undefined;
  useEffect(() => {
    if (!file) {
      setPreviewUrl(undefined);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  const save = useMutation({
    mutationFn: (draft: OnboardingValues) =>
      (mode === 'account' ? saveAccountProfile : saveOnboarding)(
        draft,
        uploaded.current,
        (avatar) => {
          uploaded.current = avatar;
        },
        setPhase
      ),
    onSuccess: onCompleted,
    onError: (error) => {
      if (dashboardErrorStatus(error) === 422) uploaded.current = undefined;
    },
    onSettled: () => {
      submitting.current = false;
    }
  });
  function update(patch: Partial<OnboardingValues>) {
    if (save.isPending) return;
    setValues((current) => ({ ...current, ...patch }));
    setErrors({});
    save.reset();
  }
  function goTo(next: number) {
    if (save.isPending || next < 0 || next > 2) return;
    if (next > step && step === 0) {
      const all = onboardingErrors(values);
      const identity = { name: all.name, nickname: all.nickname, description: all.description };
      if (Object.values(identity).some(Boolean)) {
        setErrors(identity);
        return;
      }
    }
    setErrors({});
    save.reset();
    setStep(next);
  }
  function selectAvatar(seed: string) {
    setFileError(undefined);
    update({ avatar: { kind: 'dicebear', style, seed } });
  }
  const [avatarBatch, setAvatarBatch] = useState<{
    style: AvatarStyle;
    seeds: string[];
    avatars: { seed: string; url: string }[];
  }>();
  const [avatarsError, setAvatarsError] = useState<string>();
  const [avatarRetry, setAvatarRetry] = useState(0);
  const [preview, setPreview] = useState<{ choice: OnboardingValues['avatar']; url: string }>();
  useEffect(() => {
    let active = true;
    setAvatarsError(undefined);
    void Promise.all(seeds.map(async (seed) => ({ seed, url: await avatarUrl(style, seed) })))
      .then((avatars) => {
        if (active) setAvatarBatch({ style, seeds, avatars });
      })
      .catch(() => {
        if (active) setAvatarsError('Chưa tải được avatar. Hãy thử lại.');
      });
    return () => {
      active = false;
    };
  }, [style, seeds, avatarRetry]);
  useEffect(() => {
    let active = true;
    const choice = values.avatar;
    if (choice.kind === 'dicebear')
      void avatarUrl(choice.style, choice.seed)
        .then((url) => {
          if (active) setPreview({ choice, url });
        })
        .catch(() => {});
    return () => {
      active = false;
    };
  }, [values.avatar, avatarRetry]);
  const batchReady = avatarBatch?.style === style && avatarBatch.seeds === seeds;
  const avatars = batchReady ? avatarBatch.avatars : [];
  const avatarPreview =
    values.avatar.kind === 'dicebear'
      ? preview?.choice === values.avatar
        ? preview.url
        : undefined
      : values.avatar.kind === 'existing'
        ? (user.image ?? undefined)
        : previewUrl;
  return {
    headingRef,
    formRef,
    step,
    values,
    errors,
    update,
    back: () => goTo(step - 1),
    next: () => goTo(step + 1),
    goTo: (next) => {
      if (next < step) goTo(next);
    },
    submit: () => {
      if (save.isPending || submitting.current) return;
      const errors = onboardingErrors(values);
      setErrors(errors);
      if (Object.keys(errors).length) {
        setStep(errors.name || errors.nickname || errors.description ? 0 : 2);
        return;
      }
      submitting.current = true;
      save.mutate(values);
    },
    saving: save.isPending,
    savingLabel: phase === 'uploading' ? 'Đang tải ảnh…' : 'Đang lưu hồ sơ…',
    error: save.isError ? dashboardErrorMessage(save.error) : undefined,
    avatarUrl: avatarPreview,
    avatarTab,
    setAvatarTab: (value) => {
      if (value === 'library' || value === 'upload') setAvatarTab(value);
    },
    style,
    setStyle: (value) => {
      if (!isAvatarStyle(value) || save.isPending) return;
      const next = value as AvatarStyle;
      setStyle(next);
      setFileError(undefined);
      update({
        avatar: {
          kind: 'dicebear',
          style: next,
          seed: values.avatar.kind === 'dicebear' ? values.avatar.seed : seeds[0]
        }
      });
    },
    avatars,
    avatarsLoading: !batchReady && !avatarsError,
    avatarsError,
    retryAvatars: () => setAvatarRetry((value) => value + 1),
    selectAvatar,
    shuffle: () => {
      if (!save.isPending) setSeeds(Array.from({ length: 12 }, () => crypto.randomUUID()));
    },
    selectFile: (file) => {
      if (!file || save.isPending) return;
      const error = avatarFileError(file);
      setFileError(error);
      if (!error) {
        uploaded.current = undefined;
        update({ avatar: { kind: 'upload', file } });
      }
    },
    fileError,
    today: vietnamToday()
  };
}
