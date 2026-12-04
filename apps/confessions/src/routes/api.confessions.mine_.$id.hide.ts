import { createFileRoute } from '@tanstack/react-router';
import { proxyConfessions } from '@/features/confessions/server';
import { clientIp } from '@/shared/server/client-ip';
export const Route = createFileRoute('/api/confessions/mine_/$id/hide')({
  server: {
    handlers: { POST: ({ request, params }) => proxyConfessions(request, 'hide', clientIp(request), params.id) }
  }
});
