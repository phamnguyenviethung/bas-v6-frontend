import type { ReactNode } from 'react';
import { SiteThemeProvider } from '../theme/theme-provider';
import type { SiteAppearance } from '../theme/types';
import { ThemeProvider } from 'next-themes';

export function AppProviders({
  children,
  appearance,
  preview,
  mode
}: {
  children: ReactNode;
  appearance: SiteAppearance | null;
  preview: boolean;
  mode?: 'light' | 'dark';
}) {
  return (
    <ThemeProvider
      attribute='class'
      forcedTheme={preview ? mode : undefined}
      defaultTheme='system'
      enableSystem
      storageKey='bas-confessions-theme'
      disableTransitionOnChange
    >
      <SiteThemeProvider initial={appearance} preview={preview}>
        {children}
      </SiteThemeProvider>
    </ThemeProvider>
  );
}
