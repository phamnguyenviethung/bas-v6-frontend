import { LoginForm, useAuthSession } from '@/features/auth';
import { OnboardingPage } from '@/features/onboarding';
import { PageLoader } from '@/shared/components/page-loader';
import { OAuthConsentCard } from '../components/oauth-consent-card';
import { useOAuthAuthorize } from '../hooks/use-oauth-authorize';

interface OAuthAuthorizePageProps {
  requestId?: string;
  urlError?: string;
  urlErrorDescription?: string;
}

function buildReturnTo({ requestId, urlError, urlErrorDescription }: OAuthAuthorizePageProps): string {
  const params = new URLSearchParams();
  if (requestId) params.set('request', requestId);
  if (urlError) params.set('error', urlError);
  if (urlErrorDescription) params.set('error_description', urlErrorDescription);
  const query = params.toString();
  return query ? `/oauth/authorize?${query}` : '/oauth/authorize';
}

export function OAuthAuthorizePage({ requestId, urlError, urlErrorDescription }: OAuthAuthorizePageProps) {
  const auth = useAuthSession();
  const ready = Boolean(auth.user && auth.user.profile.onboardingCompleted);
  const authorize = useOAuthAuthorize({
    requestId,
    urlError,
    urlErrorDescription,
    enabled: ready
  });

  if (auth.loading) return <PageLoader />;
  if (!auth.user) {
    return (
      <LoginForm
        connectionError={auth.errorMessage}
        onRetry={auth.retry}
        returnTo={buildReturnTo({ requestId, urlError, urlErrorDescription })}
      />
    );
  }
  if (!auth.user.profile.onboardingCompleted) {
    return (
      <OnboardingPage
        user={auth.user}
        signOut={auth.signOut}
        signingOut={auth.signingOut}
        signOutError={auth.signOutErrorMessage}
        onCompleted={auth.onboardingComplete}
      />
    );
  }

  return (
    <OAuthConsentCard
      user={auth.user}
      model={authorize}
      onSignOut={auth.signOut}
      signingOut={auth.signingOut}
      signOutError={auth.signOutErrorMessage}
    />
  );
}
