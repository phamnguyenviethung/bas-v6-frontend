import { createFileRoute } from '@tanstack/react-router';
import { OAuthAuthorizePage } from '@/features/mcp-oauth';

interface OAuthAuthorizeSearch {
  request?: string;
  error?: string;
  error_description?: string;
}

export const Route = createFileRoute('/oauth/authorize')({
  validateSearch: (search: Record<string, unknown>): OAuthAuthorizeSearch => ({
    request: typeof search.request === 'string' ? search.request : undefined,
    error: typeof search.error === 'string' ? search.error : undefined,
    error_description: typeof search.error_description === 'string' ? search.error_description : undefined
  }),
  component: OAuthAuthorizeRoute
});

function OAuthAuthorizeRoute() {
  const search = Route.useSearch();
  return (
    <OAuthAuthorizePage
      requestId={search.request}
      urlError={search.error}
      urlErrorDescription={search.error_description}
    />
  );
}
