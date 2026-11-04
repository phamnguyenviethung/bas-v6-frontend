import '@tanstack/react-start/server-only';
import { getRequestIP } from '@tanstack/react-start/server';

export function clientIp(request: Request) {
  const ip = getRequestIP({ xForwardedFor: process.env.TRUST_PROXY === 'true' });
  if (ip) return ip;
  const host = new URL(request.url).hostname;
  return ['localhost', '127.0.0.1', '[::1]'].includes(host) ? '127.0.0.1' : undefined;
}
