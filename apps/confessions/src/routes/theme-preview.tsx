import { createFileRoute } from '@tanstack/react-router';
import { ThemePreviewPage, prefetchFaqs } from '@/features/confessions';
import { isThemeId } from '@/shared/theme/types';
export const Route = createFileRoute('/theme-preview')({
  loader: ({ context }) => prefetchFaqs(context.queryClient),
  validateSearch: (search: Record<string, unknown>) => ({
    theme: isThemeId(search.theme) ? search.theme : 'default',
    decor: search.decor === 'off' ? 'off' : 'on',
    effects: search.effects === 'off' ? 'off' : 'on',
    mode: search.mode === 'dark' ? 'dark' : 'light'
  }),
  head: () => ({ meta: [{ title: 'Xem trước giao diện — BAS' }, { name: 'robots', content: 'noindex, nofollow' }] }),
  component: ThemePreviewPage
});
