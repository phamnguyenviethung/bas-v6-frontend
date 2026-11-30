import { queryOptions, type QueryClient } from '@tanstack/react-query';
import { loadPublicFaqs, type PublicFaqs } from '../services/faqs.service';
import { loadInitialFaqs } from '../services/load-initial-faqs';
export const publicFaqsKey = ['public-faqs'] as const;
export const publicFaqsOptions = () =>
  queryOptions<PublicFaqs | null>({
    queryKey: publicFaqsKey,
    queryFn: ({ signal }) => loadPublicFaqs(signal),
    staleTime: 0,
    retry: false,
    initialData: null
  });
export async function prefetchFaqs(client: QueryClient) {
  client.setQueryData(publicFaqsKey, await loadInitialFaqs());
}
