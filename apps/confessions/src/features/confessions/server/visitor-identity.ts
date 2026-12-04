import '@tanstack/react-start/server-only';
import { isValidVisitorId, isVisitorCookieConfigured, readVisitorId, visitorCookieHeader } from './visitor-cookie';

const noStore = { 'Cache-Control': 'private, no-store' };

/** GET reports whether a valid visitor cookie exists; POST claims one from a fingerprint, once per browser. */
export async function visitorIdentityResponse(request: Request) {
  if (!isVisitorCookieConfigured()) return new Response(null, { status: 503, headers: noStore });

  if (request.method === 'GET') {
    return Response.json({ ready: Boolean(readVisitorId(request)) }, { headers: noStore });
  }
  if (request.method !== 'POST') return new Response(null, { status: 405 });

  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return new Response(null, { status: 403, headers: noStore });

  const body = await request.json().catch(() => undefined);
  const visitorId = body && typeof body === 'object' ? (body as Record<string, unknown>).visitorId : undefined;
  if (!isValidVisitorId(visitorId)) return new Response(null, { status: 400, headers: noStore });

  const cookie = visitorCookieHeader(request, visitorId);
  if (!cookie) return new Response(null, { status: 503, headers: noStore });
  return new Response(null, { status: 204, headers: { ...noStore, 'Set-Cookie': cookie } });
}
