import type { QueryClient } from '@tanstack/react-query';
import { createRootRouteWithContext, HeadContent, Outlet, Scripts } from '@tanstack/react-router';
import { ThemeProvider } from 'next-themes';
import appCss from '../styles.css?url';

export interface RouterAppContext {
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<RouterAppContext>()({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'BAS Confessions' },
      {
        name: 'description',
        content:
          'Một góc nhỏ để chia sẻ những điều trong lòng. Gửi confession ẩn danh với cộng đồng BAS, không cần tạo tài khoản.'
      }
    ],
    links: [{ rel: 'stylesheet', href: appCss }]
  }),
  component: () => (
    <html lang='vi' suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <ThemeProvider
          attribute='class'
          defaultTheme='system'
          enableSystem
          storageKey='bas-confessions-theme'
          disableTransitionOnChange
        >
          <Outlet />
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  )
});
