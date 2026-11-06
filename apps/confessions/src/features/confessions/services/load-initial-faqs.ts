import { createServerFn } from '@tanstack/react-start';
export const loadInitialFaqs = createServerFn({ method: 'GET' }).handler(async () => {
  const { readUpstreamFaqs } = await import('../faqs-server');
  try {
    return await readUpstreamFaqs();
  } catch {
    return null;
  }
});
