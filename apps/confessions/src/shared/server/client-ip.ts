import '@tanstack/react-start/server-only';
import { getRequestIP } from '@tanstack/react-start/server';

function firstForwardedIp(header: string | null) {
  const first = header?.split(',')[0]?.trim();
  return first || undefined;
}

export function clientIp(request: Request) {
  const isVercel = process.env.VERCEL === '1';
  const trustProxy = isVercel || process.env.TRUST_PROXY === 'true';

  if (isVercel) {
    const vercelIp =
      firstForwardedIp(request.headers.get('x-vercel-forwarded-for')) ??
      firstForwardedIp(request.headers.get('x-real-ip'));
    if (vercelIp) return vercelIp;
  }

  try {
    const ip = getRequestIP({ xForwardedFor: trustProxy });
    if (ip) return ip;
  } catch {
    // Fallback when invoked outside a Start request context (e.g. unit tests).
  }

  if (trustProxy) {
    const forwardedIp = firstForwardedIp(request.headers.get('x-forwarded-for'));
    if (forwardedIp) return forwardedIp;
  }

  const host = new URL(request.url).hostname;
  return ['localhost', '127.0.0.1', '[::1]'].includes(host) ? '127.0.0.1' : undefined;
}
