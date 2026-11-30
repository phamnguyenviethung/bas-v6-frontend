import { createFileRoute } from '@tanstack/react-router';
import { StaffImportPage } from '@/features/staff';
export const Route = createFileRoute('/staff/import')({ component: StaffImportPage });
