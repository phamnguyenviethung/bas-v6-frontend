import { createServerFn } from '@tanstack/react-start';
// The compiler extracts this handler; the private upstream stays server-only.
export const loadInitialAppearance = createServerFn({ method: 'GET' }).handler(async () => {
  const { readUpstreamAppearance } = await import('./appearance-server');
  try {
    return (await readUpstreamAppearance()).appearance;
  } catch {
    return null;
  }
});
