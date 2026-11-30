import { queryOptions } from '@tanstack/react-query';
import { loadFaqs } from '../services/faq.service';
export const faqsKey = (userId: string) => ['faqs', userId] as const;
export const faqsOptions = (userId: string) =>
  queryOptions({
    queryKey: faqsKey(userId),
    queryFn: ({ signal }) => loadFaqs(signal),
    staleTime: 0,
    refetchOnWindowFocus: false
  });
