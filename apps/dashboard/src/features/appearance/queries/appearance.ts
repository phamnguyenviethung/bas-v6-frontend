import { queryOptions } from '@tanstack/react-query';
import { loadAppearance } from '../services/appearance.service';
import type { AppearanceTarget } from '../types';

export const appearanceKey = (userId: string, target: AppearanceTarget) => ['appearance', target, userId] as const;

export const appearanceOptions = (userId: string, target: AppearanceTarget) =>
  queryOptions({
    queryKey: appearanceKey(userId, target),
    queryFn: ({ signal }) => loadAppearance(target, signal),
    staleTime: 0
  });
