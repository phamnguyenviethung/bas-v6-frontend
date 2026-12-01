import { useEffect, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { publicFaqsOptions } from '../queries/faqs';
import type { FaqRevealState } from '../types';

export function useConfessionsFaq() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);
  const [revealState, setRevealState] = useState<FaqRevealState>('idle');
  const sectionRef = useRef<HTMLElement | null>(null);
  const hasInitializedRevealRef = useRef(false);
  const sawUnavailableRef = useRef(false);

  const query = useQuery({
    ...publicFaqsOptions(),
    enabled: ready,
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

  const items = query.data?.items ?? [];
  const unavailable = query.isError || query.data === null;

  useEffect(() => {
    if (unavailable) {
      sawUnavailableRef.current = true;
      return;
    }
    if (items.length === 0 || hasInitializedRevealRef.current) return;
    hasInitializedRevealRef.current = true;

    if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    if (sawUnavailableRef.current) {
      setRevealState('revealed');
      return;
    }

    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.9 || window.location.hash === '#faq') return;

    if (typeof IntersectionObserver === 'undefined') return;
    setRevealState('waiting');

    const reveal = () => setRevealState('revealed');
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          reveal();
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -24px 0px' }
    );
    observer.observe(section);
    section.addEventListener('focusin', reveal, { once: true });

    return () => {
      observer.disconnect();
      section.removeEventListener('focusin', reveal);
    };
  }, [unavailable, items.length]);

  return {
    ready,
    sectionRef,
    revealState,
    openQuestion,
    hasOpenQuestion: openQuestion !== null,
    setOpenQuestion,
    items,
    unavailable,
    refreshing: query.isFetching,
    retry: () => {
      void query.refetch();
    }
  };
}
