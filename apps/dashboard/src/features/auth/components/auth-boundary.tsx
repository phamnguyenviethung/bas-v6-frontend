import type { ReactNode } from 'react';
import { Link, Navigate } from '@tanstack/react-router';
import { Button } from '@bas/ui/components/ui/button';
import { IconLoader2, IconShieldLock } from '@tabler/icons-react';
import type { DashboardSession } from '@/shared/types';
import { WorkspaceAccessProvider } from '@/shared/providers/workspace-access';
import {
  accessFingerprint,
  allows,
  landingPage,
  pageAccess,
  type AccessSection,
  type AccessRequirement
} from '@/shared/hooks/use-access';
import { DashboardLayout } from '@/shared/layouts/dashboard-layout';
import { useAuthSession } from '../hooks/use-auth-session';
import { OnboardingPage } from '@/features/onboarding';
import { LoginForm } from './login-form';
export function AuthBoundary({
  children,
  section = 'profile',
  requirement
}: {
  children: (session: DashboardSession) => ReactNode;
  section?: AccessSection;
  requirement?: AccessRequirement;
}) {
  const auth = useAuthSession();
  if (auth.loading)
    return (
      <main className='auth-loading' role='status'>
        <IconLoader2 className='spin' aria-hidden='true' />
        <span>Đang mở không gian quản trị…</span>
      </main>
    );
  if (auth.user && !auth.user.profile.onboardingCompleted)
    return (
      <OnboardingPage
        user={auth.user}
        signOut={auth.signOut}
        signingOut={auth.signingOut}
        signOutError={auth.signOutErrorMessage}
        onCompleted={auth.onboardingComplete}
      />
    );
  if (!auth.user) return <LoginForm connectionError={auth.errorMessage} onRetry={auth.retry} />;
  const session = { user: auth.user, signOut: auth.signOut, signingOut: auth.signingOut };
  const policy: AccessRequirement = requirement ?? pageAccess[section];
  const allowed = allows(auth.user, policy);
  if (!allowed && section === 'confessions') return <Navigate to={landingPage(auth.user)} replace />;
  return (
    <WorkspaceAccessProvider key={accessFingerprint(auth.user)} user={auth.user}>
      {allowed ? (
        children(session)
      ) : (
        <DashboardLayout session={session} section={section}>
          <section className='access-denied' aria-labelledby='access-denied-title'>
            <IconShieldLock aria-hidden='true' />
            <h1 id='access-denied-title'>Bạn chưa có quyền truy cập</h1>
            <p>
              {policy.superAdminOnly
                ? 'Khu vực này chỉ dành cho Super Admin.'
                : `Bạn cần quyền ${policy.permissions?.join(', ') || policy.roles?.join(', ')} để mở khu vực này. Liên hệ Super Admin để được cấp quyền.`}
            </p>
            <Button asChild>
              <Link to={landingPage(auth.user)}>Về khu vực của tôi</Link>
            </Button>
            <Button variant='ghost' onClick={auth.signOut} disabled={auth.signingOut}>
              Đăng xuất
            </Button>
          </section>
        </DashboardLayout>
      )}
      {auth.signOutErrorMessage && (
        <div className='global-error' role='alert'>
          {auth.signOutErrorMessage}
        </div>
      )}
    </WorkspaceAccessProvider>
  );
}
