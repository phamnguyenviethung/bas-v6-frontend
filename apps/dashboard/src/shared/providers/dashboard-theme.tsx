import type { ReactNode } from 'react';
import { ThemeProvider } from 'next-themes';

export function DashboardTheme({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute='class' defaultTheme='system' storageKey='bas-dashboard-theme' disableTransitionOnChange>
      {children}
    </ThemeProvider>
  );
}
