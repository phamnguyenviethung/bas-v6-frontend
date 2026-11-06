import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { publicFaqsOptions } from '../queries/faqs';
export function useConfessionsFaq() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);
  const query = useQuery({
    ...publicFaqsOptions(),
    enabled: typeof window !== 'undefined',
    refetchOnWindowFocus: false,
    refetchOnMount: 'always'
  });
  const refetch = query.refetch;
  useEffect(() => {
    const refresh = () => {
      if (!document.hidden) void refetch({ cancelRefetch: false });
    };
    window.addEventListener('focus', refresh);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.removeEventListener('focus', refresh);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [refetch]);
  return {
    ready,
    openQuestion,
    setOpenQuestion,
    items: query.data?.items ?? [],
    unavailable: query.isError || query.data === null,
    refreshing: query.isFetching,
    retry: () => {
      void query.refetch();
    }
  };
}
