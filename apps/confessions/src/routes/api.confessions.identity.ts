import { createFileRoute } from '@tanstack/react-router';
import { visitorIdentityResponse } from '@/features/confessions/server';
export const Route = createFileRoute('/api/confessions/identity')({
  server: {
    handlers: {
      GET: ({ request }) => visitorIdentityResponse(request),
      POST: ({ request }) => visitorIdentityResponse(request)
    }
  }
});
