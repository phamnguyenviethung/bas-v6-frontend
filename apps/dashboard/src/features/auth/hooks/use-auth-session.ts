import type { DashboardUser } from '@/shared/types';
import { useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { dashboardErrorMessage, dashboardErrorStatus } from '@/shared/services/error-message';
import { getDashboardSession, signOutDashboard } from '../services/auth.service';
import { replaceWorkspaceSession, sessionKey } from '../queries/session';
export function useAuthSession(adminOnly = false) {
  const client = useQueryClient();
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const session = useQuery({
    queryKey: sessionKey,
    queryFn: getDashboardSession,
    enabled: hydrated,
    retry: false,
    staleTime: 30_000
  });
  const logout = useMutation({
    mutationFn: signOutDashboard,
    onSuccess: async () => {
      await replaceWorkspaceSession(client, null);
    }
  });
  useEffect(() => {
    const expire = (error: unknown) => {
      if ([401, 403].includes(dashboardErrorStatus(error) ?? 0))
        void client.invalidateQueries({ queryKey: sessionKey });
    };
    const queries = client.getQueryCache().subscribe((event) => {
      if (event.type === 'updated' && event.action.type === 'error' && event.query.queryKey[0] !== sessionKey[0])
        expire(event.query.state.error);
    });
    const mutations = client.getMutationCache().subscribe((event) => {
      if (event.type === 'updated' && event.action.type === 'error') expire(event.mutation.state.error);
    });
    return () => {
      queries();
      mutations();
    };
  }, [client]);
  return {
    onboardingComplete: (user: DashboardUser) => replaceWorkspaceSession(client, user),
    user: session.isError ? undefined : session.data,
    loading: !hydrated || session.isPending,
    errorMessage: session.error ? dashboardErrorMessage(session.error) : undefined,
    forbidden:
      dashboardErrorStatus(session.error) === 403 ||
      Boolean(adminOnly && session.data && !session.data.roles.some((role) => role.code === 'admin')),
    retry: () => {
      void session.refetch();
    },
    signOut: () => logout.mutate(),
    signingOut: logout.isPending,
    signOutErrorMessage: logout.error ? dashboardErrorMessage(logout.error) : undefined
  };
}
