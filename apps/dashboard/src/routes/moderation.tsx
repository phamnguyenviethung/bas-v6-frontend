import { createFileRoute } from '@tanstack/react-router';
import { ApprovalQueuePage } from '@/features/moderation';

export const Route = createFileRoute('/moderation')({
  head: () => ({ meta: [{ title: 'Duyệt confession — BAS Workspace' }] }),
  component: ApprovalQueuePage
});
