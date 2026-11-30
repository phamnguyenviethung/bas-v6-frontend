import { createFileRoute } from '@tanstack/react-router';
import { ApprovalQueuePage } from '@/features/moderation';

export const Route = createFileRoute('/moderation')({
  component: ApprovalQueuePage
});
