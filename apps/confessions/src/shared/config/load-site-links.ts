import { createServerFn } from '@tanstack/react-start';

export const loadSiteLinks = createServerFn({ method: 'GET' }).handler(async () => {
  const { readSiteLinks } = await import('./site-links-server');
  return readSiteLinks();
});
