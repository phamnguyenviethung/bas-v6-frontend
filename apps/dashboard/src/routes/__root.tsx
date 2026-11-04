import type { QueryClient } from '@tanstack/react-query';
import { createRootRouteWithContext, HeadContent, Outlet, Scripts } from '@tanstack/react-router';
import { DashboardTheme } from '@/shared/providers/dashboard-theme';
import appCss from '../styles.css?url';

export interface RouterAppContext {
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<RouterAppContext>()({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'BAS · Không gian quản trị' },
      { name: 'robots', content: 'noindex, nofollow' }
    ],
    links: [{ rel: 'stylesheet', href: appCss }]
  }),
  component: () => (
    <html lang='vi' suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <DashboardTheme>
          <Outlet />
        </DashboardTheme>
        <Scripts />
      </body>
    </html>
  )
});
