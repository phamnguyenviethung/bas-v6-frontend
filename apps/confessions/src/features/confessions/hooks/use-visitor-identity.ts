import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { VisitorIdentity } from '../types';
import { ensureVisitorSession } from '../services/visitor-identity.service';

export function useVisitorIdentity(enabled = true): VisitorIdentity {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const query = useQuery({
    queryKey: ['confessions', 'visitor-session'],
    queryFn: ensureVisitorSession,
    enabled: hydrated && enabled,
    staleTime: Infinity,
    gcTime: Infinity,
    retry: false
  });
  return {
    status: query.data ? 'ready' : !enabled ? 'idle' : query.isError ? 'error' : 'pending',
    retry: () => {
      void query.refetch();
    }
  };
}
