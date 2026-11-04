import { createFileRoute } from '@tanstack/react-router';
import { StaffPage } from '@/features/staff';
export const Route = createFileRoute('/staff')({
  head: () => ({ meta: [{ title: 'Nhân sự — BAS Workspace' }] }),
  component: StaffPage
});
