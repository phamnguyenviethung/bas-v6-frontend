import { can, Permission } from '@/shared/services/access';
import { useEffect, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useIdentityEditor } from '@/features/onboarding';
import { sessionKey } from '@/features/auth';
import type { DashboardUser } from '@/shared/types';
import { dashboardErrorMessage } from '@/shared/services/error-message';
import { profileAnalyticsOptions } from '../queries/profile.queries';
import { profileStats } from '../services/profile.service';
import type { ProfilePeriod } from '../types';
export function useProfile(user: DashboardUser) {
  const [days, setDays] = useState<ProfilePeriod>(30);
  const canReadCfs = can(user, Permission['confessions:read']);
  const query = useQuery({ ...profileAnalyticsOptions(user.id, days), enabled: canReadCfs });
  return {
    canReadCfs,
    days,
    setDays: (value: string) => {
      if (['7', '15', '30'].includes(value)) setDays(Number(value) as ProfilePeriod);
    },
    data: query.data,
    stats: query.data ? profileStats(query.data) : undefined,
    loading: query.isPending,
    refreshing: query.isFetching,
    error: query.isError ? dashboardErrorMessage(query.error) : undefined,
    refresh: () => {
      if (canReadCfs) void query.refetch();
    }
  };
}
export function useProfileEditor(user: DashboardUser) {
  const client = useQueryClient();
  const [saved, setSaved] = useState(false);
  const editor = useIdentityEditor(
    user,
    async (updated) => {
      await client.cancelQueries({ queryKey: sessionKey });
      client.setQueryData(sessionKey, updated);
      setSaved(true);
    },
    'account'
  );
  useEffect(() => {
    setSaved(false);
  }, [editor.values]);
  return {
    ...editor,
    saved,
    update: (patch: Parameters<typeof editor.update>[0]) => {
      setSaved(false);
      editor.update(patch);
    }
  };
}
