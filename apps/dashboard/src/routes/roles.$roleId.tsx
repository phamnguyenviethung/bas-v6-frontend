import { createFileRoute } from '@tanstack/react-router';
import { RoleEditorPage } from '@/features/roles';
export const Route = createFileRoute('/roles/$roleId')({
  component: () => <RoleEditorPage key={Route.useParams().roleId} roleId={Route.useParams().roleId} />
});
