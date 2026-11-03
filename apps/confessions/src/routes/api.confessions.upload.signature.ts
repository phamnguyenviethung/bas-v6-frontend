import { createFileRoute } from '@tanstack/react-router';
import { proxyConfessions } from '../server/confessions-proxy';
import { clientIp } from '../server/client-ip';
export const Route = createFileRoute('/api/confessions/upload/signature')({
  server: { handlers: { POST: ({ request }) => proxyConfessions(request, 'signature', clientIp(request)) } }
});
