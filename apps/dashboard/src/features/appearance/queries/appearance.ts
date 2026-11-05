import { queryOptions } from '@tanstack/react-query';
import { loadAppearance } from '../services/appearance.service';
export const appearanceKey = (userId: string) => ['appearance', userId] as const;
export const appearanceOptions = (userId: string) =>
  queryOptions({ queryKey: appearanceKey(userId), queryFn: ({ signal }) => loadAppearance(signal), staleTime: 0 });
