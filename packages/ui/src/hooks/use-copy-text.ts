import { useEffect, useRef, useState } from 'react';
import { copyText } from '../lib/copy-text';

export function useCopyText(text: string) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const generation = useRef(0);
  useEffect(() => {
    generation.current++;
    setStatus('idle');
    return () => {
      generation.current++;
    };
  }, [text]);
  useEffect(() => {
    if (status !== 'copied') return;
    const timer = setTimeout(() => setStatus('idle'), 2000);
    return () => clearTimeout(timer);
  }, [status]);
  return {
    copied: status === 'copied',
    copyError: status === 'error' ? 'Chưa sao chép được. Bạn có thể chọn và sao chép nội dung trực tiếp.' : undefined,
    /** Resolves true when the clipboard write succeeded. */
    copy: async (): Promise<boolean> => {
      const current = ++generation.current;
      try {
        await copyText(text);
        if (generation.current === current) setStatus('copied');
        return true;
      } catch {
        if (generation.current === current) setStatus('error');
        return false;
      }
    }
  };
}
