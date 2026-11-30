import { createFileRoute } from '@tanstack/react-router';
import { faqsResponse } from '@/features/confessions/server';
export const Route = createFileRoute('/api/faqs')({
  server: { handlers: { GET: ({ request }) => faqsResponse(request) } }
});
