import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { identifyVisitor } from '../lib/visitor-identity';

export function useVisitorIdentity() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return useQuery({
    queryKey: ['confessions', 'visitor-identity'],
    queryFn: identifyVisitor,
    enabled: hydrated,
    staleTime: Infinity,
    gcTime: Infinity,
    retry: false
  });
}
