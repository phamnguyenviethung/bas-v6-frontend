import { createFileRoute } from '@tanstack/react-router';
import { MinePage } from '@/features/confessions';

export const Route = createFileRoute('/mine')({
  head: () => ({
    meta: [{ title: 'Confession của tôi — BAS Confession' }, { name: 'robots', content: 'noindex, nofollow' }]
  }),
  component: MinePage
});
