import '@tanstack/react-start/server-only';
import { normalizeWorkspaceUrl } from './workspace-url';

export function readWorkspaceUrl(): string | null {
  return normalizeWorkspaceUrl(process.env.WORKSPACE_URL || process.env.VITE_WORKSPACE_URL);
}
