import { createFileRoute } from '@tanstack/react-router';
import { ConfessionsHomePage, prefetchFaqs } from '@/features/confessions';
export const Route = createFileRoute('/')({
  loader: ({ context }) => prefetchFaqs(context.queryClient),
  headers: () => ({ 'Cache-Control': 'no-store' }),
  component: ConfessionsHomePage
});
