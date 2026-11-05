import { createFileRoute } from '@tanstack/react-router';
import { AppearancePage } from '@/features/appearance';
export const Route = createFileRoute('/appearance')({
  head: () => ({ meta: [{ title: 'Giao diện — BAS Workspace' }] }),
  component: AppearancePage
});
