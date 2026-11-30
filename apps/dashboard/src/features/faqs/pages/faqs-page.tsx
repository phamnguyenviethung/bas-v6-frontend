import { AuthBoundary } from '@/features/auth';
import { DashboardLayout } from '@/shared/layouts/dashboard-layout';
import type { DashboardSession } from '@/shared/types';
import { useFaqsSettings } from '../hooks/use-faqs-settings';
import { FaqWorkspace } from '../components/faq-workspace';
function Workspace({ session }: { session: DashboardSession }) {
  const model = useFaqsSettings(session.user.id);
  return (
    <DashboardLayout session={session} section='faqs'>
      <FaqWorkspace model={model} />
    </DashboardLayout>
  );
}
export function FaqsPage() {
  return (
    <AuthBoundary section='faqs'>{(session) => <Workspace key={session.user.id} session={session} />}</AuthBoundary>
  );
}
