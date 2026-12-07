import { createFileRoute } from '@tanstack/react-router';
import { proxyConfessions } from '@/features/confessions/server';
import { clientIp } from '@/shared/server/client-ip';
export const Route = createFileRoute('/api/confessions/mine_/$id/cancel')({
  server: {
    handlers: { POST: ({ request, params }) => proxyConfessions(request, 'cancel', clientIp(request), params.id) }
  }
});
