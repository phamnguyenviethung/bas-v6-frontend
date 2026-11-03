import { createFileRoute } from '@tanstack/react-router';
import { proxyConfessions } from '../server/confessions-proxy';
import { clientIp } from '../server/client-ip';
export const Route = createFileRoute('/api/confessions/')({
  server: { handlers: { POST: ({ request }) => proxyConfessions(request, 'create', clientIp(request)) } }
});
