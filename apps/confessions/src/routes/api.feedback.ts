import { createFileRoute } from '@tanstack/react-router';
import { proxyConfessions } from '@/features/confessions/server';
import { clientIp } from '@/shared/server/client-ip';

export const Route = createFileRoute('/api/feedback')({
  server: { handlers: { POST: ({ request }) => proxyConfessions(request, 'feedback', clientIp(request)) } }
});
