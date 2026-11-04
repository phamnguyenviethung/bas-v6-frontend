import { useMemo } from 'react';
import { resolveAvatarImage } from '../services/avatar-library';
export function useProfileAvatar(source?: string | null) {
  return useMemo(() => resolveAvatarImage(source), [source]);
}
