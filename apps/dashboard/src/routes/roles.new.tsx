import { createFileRoute } from '@tanstack/react-router';
import { RoleEditorPage } from '@/features/roles';
export const Route = createFileRoute('/roles/new')({ component: () => <RoleEditorPage /> });
