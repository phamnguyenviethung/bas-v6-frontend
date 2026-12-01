import type { QueryClient } from '@tanstack/react-query';
import { createRootRouteWithContext, HeadContent, Outlet, Scripts } from '@tanstack/react-router';
import { NotFoundPage } from '@/features/confessions';
import { loadWorkspaceUrl } from '@/shared/config/load-workspace-url';
import { AppProviders } from '@/shared/providers/app-providers';
import { loadInitialAppearance } from '@/shared/theme/load-appearance';
import { defaultAppearance, previewAppearance } from '@/shared/theme/types';
import appCss from '../styles.css?url';

export interface RouterAppContext {
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<RouterAppContext>()({
  staleTime: 0,
  loaderDeps: ({ search }) => search,
  loader: async ({ location }) => {
    const preview = location.pathname === '/theme-preview';
    const search = Object.fromEntries(new URLSearchParams(location.searchStr));
    const [appearance, workspaceUrl] = await Promise.all([
      preview ? Promise.resolve(previewAppearance(search)) : loadInitialAppearance(),
      loadWorkspaceUrl()
    ]);
    return {
      appearance,
      workspaceUrl,
      preview,
      mode: search.mode === 'dark' ? ('dark' as const) : ('light' as const)
    };
  },
  headers: () => ({ 'Cache-Control': 'no-store' }),
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'BAS Confession' },
      {
        name: 'description',
        content:
          'Một góc nhỏ để chia sẻ những điều trong lòng. Gửi confession ẩn danh với cộng đồng BAS, không cần tạo tài khoản.'
      }
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/favicon.png' },
      { rel: 'shortcut icon', type: 'image/png', href: '/favicon.png' },
      { rel: 'apple-touch-icon', sizes: '192x192', href: '/apple-touch-icon.png' }
    ]
  }),
  notFoundComponent: NotFoundPage,
  component: Root
});

function Root() {
  const { appearance, workspaceUrl, preview, mode } = Route.useLoaderData();
  return (
    <html
      lang='vi'
      data-site-theme={(appearance ?? defaultAppearance).themeId}
      data-site-decor={(appearance ?? defaultAppearance).decorEnabled ? 'on' : 'off'}
      data-seasonal-motion='off'
      suppressHydrationWarning
    >
      <head>
        <HeadContent />
      </head>
      <body>
        <AppProviders appearance={appearance} workspaceUrl={workspaceUrl} preview={preview} mode={mode}>
          <Outlet />
        </AppProviders>
        <Scripts />
      </body>
    </html>
  );
}
