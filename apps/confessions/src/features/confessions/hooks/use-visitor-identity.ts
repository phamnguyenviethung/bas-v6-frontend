import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { VisitorIdentity } from '../types';
import { identifyVisitor } from '../services/visitor-identity.service';

export function useVisitorIdentity(): VisitorIdentity {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const query = useQuery({
    queryKey: ['confessions', 'visitor-identity'],
    queryFn: identifyVisitor,
    enabled: hydrated,
    staleTime: Infinity,
    gcTime: Infinity,
    retry: false
  });
  return {
    visitorId: query.data,
    status: query.isError ? 'error' : query.data ? 'ready' : 'pending',
    retry: () => {
      void query.refetch();
    }
  };
}
