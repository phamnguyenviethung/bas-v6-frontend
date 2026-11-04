import { createFileRoute } from '@tanstack/react-router';
import { proxyConfessions } from '@/features/confessions/server';
import { clientIp } from '@/shared/server/client-ip';
export const Route = createFileRoute('/api/confessions/mine')({
  server: { handlers: { GET: ({ request }) => proxyConfessions(request, 'mine', clientIp(request)) } }
});
