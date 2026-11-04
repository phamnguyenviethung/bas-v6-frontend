import type { ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { Button } from '@bas/ui/components/ui/button';
import { IconLoader2, IconShieldLock } from '@tabler/icons-react';
import type { DashboardSession } from '@/shared/types';
import { useAuthSession } from '../hooks/use-auth-session';
import { OnboardingPage } from '@/features/onboarding';
import { LoginForm } from './login-form';
export function AuthBoundary({
  children,
  adminOnly = false
}: {
  children: (session: DashboardSession) => ReactNode;
  adminOnly?: boolean;
}) {
  const auth = useAuthSession(adminOnly);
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
  if (auth.forbidden)
    return (
      <main className='access-denied'>
        <IconShieldLock aria-hidden='true' />
        <h1>Bạn chưa có quyền truy cập</h1>
        <p>Khu vực nhân sự chỉ dành cho quản trị viên.</p>
        <Button asChild>
          <Link to='/'>Về Confessions</Link>
        </Button>
        <Button variant='ghost' onClick={auth.signOut}>
          Đăng xuất
        </Button>
      </main>
    );
  if (!auth.user) return <LoginForm connectionError={auth.errorMessage} onRetry={auth.retry} />;
  return (
    <>
      {children({ user: auth.user, signOut: auth.signOut, signingOut: auth.signingOut })}
      {auth.signOutErrorMessage && (
        <div className='global-error' role='alert'>
          {auth.signOutErrorMessage}
        </div>
      )}
    </>
  );
}
