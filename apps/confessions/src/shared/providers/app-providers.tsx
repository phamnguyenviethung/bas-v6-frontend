import { createContext, useContext, type ReactNode } from 'react';
import { readClientWorkspaceUrl, type SiteLinks } from '../config/site-links';
import { SiteThemeProvider } from '../theme/theme-provider';
import type { SiteAppearance } from '../theme/types';
import { ThemeProvider } from 'next-themes';

const SiteLinksContext = createContext<SiteLinks>({ workspaceUrl: null, fanpageUrl: null });

export function useWorkspaceUrl() {
  return useContext(SiteLinksContext).workspaceUrl ?? readClientWorkspaceUrl();
}

export function useFanpageUrl() {
  return useContext(SiteLinksContext).fanpageUrl;
}

export function AppProviders({
  children,
  appearance,
  links = { workspaceUrl: null, fanpageUrl: null },
  preview,
  mode
}: {
  children: ReactNode;
  appearance: SiteAppearance | null;
  links?: SiteLinks;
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
      <SiteLinksContext.Provider value={links}>
        <SiteThemeProvider initial={appearance} preview={preview}>
          {children}
        </SiteThemeProvider>
      </SiteLinksContext.Provider>
    </ThemeProvider>
  );
}
