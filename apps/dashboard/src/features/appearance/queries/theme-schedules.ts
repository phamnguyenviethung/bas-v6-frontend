import { queryOptions } from '@tanstack/react-query';
import { loadResolvedAppearance, loadSchedules } from '../services/theme-schedule.service';
import type { AppearanceTarget } from '../types';

export const schedulesKey = (userId: string) => ['appearance', 'schedules', userId] as const;
export const resolvedAppearanceKey = (target: AppearanceTarget) => ['appearance', target, 'resolved'] as const;

export const schedulesOptions = (userId: string, includeEnded: boolean) =>
  queryOptions({
    queryKey: [...schedulesKey(userId), includeEnded] as const,
    queryFn: ({ signal }) => loadSchedules(includeEnded, signal),
    staleTime: 0
  });

export const resolvedAppearanceOptions = (target: AppearanceTarget) =>
  queryOptions({
    queryKey: resolvedAppearanceKey(target),
    queryFn: ({ signal }) => loadResolvedAppearance(target, signal),
    staleTime: 0,
    refetchInterval: 60_000
  });
