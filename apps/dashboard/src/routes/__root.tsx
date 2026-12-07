import type { QueryClient } from '@tanstack/react-query';
import { createRootRouteWithContext, HeadContent, Outlet, Scripts } from '@tanstack/react-router';
import { DashboardTheme } from '@/shared/providers/dashboard-theme';
import { APPEARANCE_STORAGE_KEY, THEME_IDS } from '@/shared/theme/types';
import appCss from '../styles.css?url';

const appearanceBootScript = `try{var d=JSON.parse(localStorage.getItem(${JSON.stringify(APPEARANCE_STORAGE_KEY)})||'null');if(d&&${JSON.stringify(THEME_IDS)}.indexOf(d.themeId)!==-1){document.documentElement.dataset.dashboardTheme=d.themeId;document.documentElement.dataset.dashboardDecor=d.decorEnabled===false?'off':'on';}}catch{}`;

export interface RouterAppContext {
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<RouterAppContext>()({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'BAS Workspace' },
      { name: 'robots', content: 'noindex, nofollow' }
    ],
    links: [{ rel: 'stylesheet', href: appCss }]
  }),
  component: () => (
    <html lang='vi' suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: appearanceBootScript }} />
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
