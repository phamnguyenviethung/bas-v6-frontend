import { createQueryClient } from '@bas/api/dashboard';
import { setupRouterSsrQueryIntegration } from '@tanstack/react-router-ssr-query';
import { createRouter as createTanStackRouter } from '@tanstack/react-router';
import { PageLoader } from './shared/components/page-loader';
import { routeTree } from './routeTree.gen';

export function getRouter() {
  const queryClient = createQueryClient();
  const router = createTanStackRouter({
    routeTree,
    defaultPreload: 'intent',
    defaultPendingComponent: PageLoader,
    context: { queryClient }
  });
  setupRouterSsrQueryIntegration({ router, queryClient });
  return router;
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
