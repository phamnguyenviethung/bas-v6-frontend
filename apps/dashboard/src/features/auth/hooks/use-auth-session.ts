import { accessFingerprint } from '@/shared/services/access';
import type { DashboardUser } from '@/shared/types';
import { useEffect, useRef, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { dashboardErrorMessage, dashboardErrorStatus } from '@/shared/services/error-message';
import { getDashboardSession, signOutDashboard } from '../services/auth.service';
import { replaceWorkspaceSession, sessionKey } from '../queries/session';
export function useAuthSession() {
  const client = useQueryClient();
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const session = useQuery({
    queryKey: sessionKey,
    queryFn: async () => {
      const next = await getDashboardSession();
      if (accessFingerprint(client.getQueryData<DashboardUser | null>(sessionKey)) !== accessFingerprint(next)) {
        await client.cancelQueries({ predicate: (query) => query.queryKey[0] !== sessionKey[0] });
        client.removeQueries({ predicate: (query) => query.queryKey[0] !== sessionKey[0] });
      }
      return next;
    },
    enabled: hydrated,
    retry: false,
    staleTime: 0,
    refetchOnWindowFocus: true,
    refetchInterval: 30_000,
    refetchIntervalInBackground: false
  });
  const logout = useMutation({
    mutationFn: signOutDashboard,
    onSuccess: async () => {
      await replaceWorkspaceSession(client, null);
    }
  });
  const lastRecheck = useRef(0);
  useEffect(() => {
    const expire = (error: unknown) => {
      if ([401, 403].includes(dashboardErrorStatus(error) ?? 0) && Date.now() - lastRecheck.current > 1000) {
        lastRecheck.current = Date.now();
        void client.invalidateQueries({ queryKey: sessionKey });
      }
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
    retry: () => {
      void session.refetch();
    },
    signOut: () => logout.mutate(),
    signingOut: logout.isPending,
    signOutErrorMessage: logout.error ? dashboardErrorMessage(logout.error) : undefined
  };
}
