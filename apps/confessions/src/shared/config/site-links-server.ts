import '@tanstack/react-start/server-only';
import { normalizeExternalUrl, type SiteLinks } from './site-links';

export function readWorkspaceUrl(): string | null {
  return normalizeExternalUrl(process.env.WORKSPACE_URL || process.env.VITE_WORKSPACE_URL);
}

export function readFanpageUrl(): string | null {
  return normalizeExternalUrl(process.env.FANPAGE_URL);
}

export function readSiteLinks(): SiteLinks {
  return { workspaceUrl: readWorkspaceUrl(), fanpageUrl: readFanpageUrl() };
}
