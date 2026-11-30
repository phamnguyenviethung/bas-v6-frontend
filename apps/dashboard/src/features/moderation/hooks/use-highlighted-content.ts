import { useEffect, useMemo, useRef } from 'react';
import { annotate } from 'rough-notation';
import { highlightColors, highlightLabels, splitContent } from '../services/highlight.service';
import type { AiHighlight } from '../types';

export function useHighlightedContent(content: string, highlights: AiHighlight[]) {
  const root = useRef<HTMLElement | null>(null);
  const segments = useMemo(
    () =>
      splitContent(content, highlights).map(({ text, highlight }) => ({
        text,
        kind: highlight?.kind,
        title: highlight ? `${highlightLabels[highlight.kind]}: ${highlight.reason}` : undefined
      })),
    [content, highlights]
  );
  const signature = JSON.stringify(segments);
  useEffect(() => {
    const container = root.current;
    if (!container) return;
    const animate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const annotations = [...container.querySelectorAll<HTMLElement>('[data-highlight-kind]')].map((element) => {
      const annotation = annotate(element, {
        type: 'highlight',
        multiline: true,
        animate,
        animationDuration: 500,
        iterations: 1,
        color: highlightColors[element.dataset.highlightKind as AiHighlight['kind']]
      });
      annotation.show();
      return annotation;
    });
    return () => annotations.forEach((annotation) => annotation.remove());
  }, [signature]);
  return { root, segments };
}
