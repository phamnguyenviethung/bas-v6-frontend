import { useEffect, useRef, useState } from 'react';

const PREVIEW_LINES = 6;

export function useApprovalPreview() {
  const contentRef = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [overflows, setOverflows] = useState(false);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    function measure(element: HTMLParagraphElement) {
      const lineHeight = parseFloat(getComputedStyle(element).lineHeight);
      setOverflows(element.getBoundingClientRect().height > PREVIEW_LINES * lineHeight + 1);
    }
    const observer = new ResizeObserver(() => measure(content));
    observer.observe(content);
    measure(content);
    return () => observer.disconnect();
  }, []);

  return {
    contentRef,
    expanded,
    overflows,
    maxHeight: expanded ? undefined : `${PREVIEW_LINES}lh`,
    toggle: () => setExpanded((open) => !open)
  };
}
