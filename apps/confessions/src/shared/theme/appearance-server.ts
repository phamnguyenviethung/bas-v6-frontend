import '@tanstack/react-start/server-only';
import { parseResolvedAppearance } from './types';
export async function readUpstreamAppearance() {
  const backend = process.env.BACKEND_API_URL;
  if (!backend) throw new Error('Appearance unavailable');
  const url = new URL('/api/site-appearance', backend);
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Appearance unavailable');
  const response = await fetch(url, {
    headers: { Accept: 'application/json' },
    cache: 'no-store',
    redirect: 'error',
    signal: AbortSignal.timeout(1000)
  });
  if (!response.ok) throw new Error('Appearance unavailable');
  return parseResolvedAppearance(await response.json());
}
export async function appearanceResponse() {
  try {
    const { appearance, activeUntil } = await readUpstreamAppearance();
    return Response.json({ ...appearance, activeUntil }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return Response.json(
      { message: 'Chưa tải được giao diện.' },
      { status: 503, headers: { 'Cache-Control': 'no-store' } }
    );
  }
}
