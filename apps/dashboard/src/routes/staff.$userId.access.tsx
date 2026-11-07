import { createFileRoute } from '@tanstack/react-router';
import { StaffAccessPage } from '@/features/staff';
export const Route = createFileRoute('/staff/$userId/access')({
  component: () => <StaffAccessPage key={Route.useParams().userId} userId={Route.useParams().userId} />
});
