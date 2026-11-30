import { createFileRoute } from '@tanstack/react-router';
import { appearanceResponse } from '@/shared/theme/appearance-server';
export const Route = createFileRoute('/api/site-appearance')({
  server: { handlers: { GET: () => appearanceResponse() } }
});
