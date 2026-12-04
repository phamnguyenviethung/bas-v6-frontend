import { createServerFn } from '@tanstack/react-start';

export const loadWorkspaceUrl = createServerFn({ method: 'GET' }).handler(async () => {
  const { readWorkspaceUrl } = await import('./workspace-url-server');
  return readWorkspaceUrl();
});
