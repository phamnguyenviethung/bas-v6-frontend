import { createContext, useContext, type ReactNode } from 'react';
import { readClientWorkspaceUrl } from '../config/workspace-url';
import { SiteThemeProvider } from '../theme/theme-provider';
import type { SiteAppearance } from '../theme/types';
import { ThemeProvider } from 'next-themes';

const WorkspaceUrlContext = createContext<string | null>(null);

export function useWorkspaceUrl() {
  return useContext(WorkspaceUrlContext) ?? readClientWorkspaceUrl();
}

export function AppProviders({
  children,
  appearance,
  workspaceUrl = null,
  preview,
  mode
}: {
  children: ReactNode;
  appearance: SiteAppearance | null;
  workspaceUrl?: string | null;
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
      <WorkspaceUrlContext.Provider value={workspaceUrl}>
        <SiteThemeProvider initial={appearance} preview={preview}>
          {children}
        </SiteThemeProvider>
      </WorkspaceUrlContext.Provider>
    </ThemeProvider>
  );
}
