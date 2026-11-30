import '@tanstack/react-start/server-only';
import { parsePublicFaqs } from './services/faqs.service';
export async function readUpstreamFaqs(signal?: AbortSignal) {
  const backend = process.env.BACKEND_API_URL;
  if (!backend) throw new Error('FAQ unavailable');
  const url = new URL('/api/faqs', backend);
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('FAQ unavailable');
  const response = await fetch(url, {
    headers: { Accept: 'application/json' },
    cache: 'no-store',
    redirect: 'error',
    signal: signal ? AbortSignal.any([signal, AbortSignal.timeout(1500)]) : AbortSignal.timeout(1500)
  });
  if (!response.ok) throw new Error('FAQ unavailable');
  return parsePublicFaqs(await response.json());
}
export async function faqsResponse(request: Request) {
  try {
    return Response.json(await readUpstreamFaqs(request.signal), { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return Response.json(
      { message: 'Chưa tải được câu hỏi thường gặp.' },
      { status: 503, headers: { 'Cache-Control': 'no-store' } }
    );
  }
}
