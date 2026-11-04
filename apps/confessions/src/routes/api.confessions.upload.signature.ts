import { createFileRoute } from '@tanstack/react-router';
import { proxyConfessions } from '@/features/confessions/server';
import { clientIp } from '@/shared/server/client-ip';
export const Route = createFileRoute('/api/confessions/upload/signature')({
  server: { handlers: { POST: ({ request }) => proxyConfessions(request, 'signature', clientIp(request)) } }
});
