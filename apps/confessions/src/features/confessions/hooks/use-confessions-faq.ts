import { useState } from 'react';

export function useConfessionsFaq() {
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);
  return { openQuestion, setOpenQuestion };
}
