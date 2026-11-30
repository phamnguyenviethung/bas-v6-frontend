import { createFileRoute } from '@tanstack/react-router';
import { StaffEditorPage } from '@/features/staff';
export const Route = createFileRoute('/staff/new')({ component: () => <StaffEditorPage /> });
