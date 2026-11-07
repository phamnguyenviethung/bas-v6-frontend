import { createFileRoute } from '@tanstack/react-router';
import { StaffEditorPage } from '@/features/staff';
export const Route = createFileRoute('/staff/$userId/')({
  component: () => <StaffEditorPage key={Route.useParams().userId} userId={Route.useParams().userId} />
});
