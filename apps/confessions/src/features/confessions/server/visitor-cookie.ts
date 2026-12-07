import '@tanstack/react-start/server-only';
import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'node:crypto';

export const VISITOR_COOKIE = 'bas_vid';
const COOKIE_PATH = '/api/confessions';
const MAX_AGE_SECONDS = 60 * 60 * 24 * 365;
const VISITOR_ID_PATTERN = /^[A-Za-z0-9_-]{8,128}$/;

function secretKey() {
  const secret = process.env.VISITOR_COOKIE_SECRET;
  return secret && secret.length >= 16 ? createHash('sha256').update(secret).digest() : undefined;
}

export const isVisitorCookieConfigured = () => secretKey() !== undefined;
export const isValidVisitorId = (value: unknown): value is string =>
  typeof value === 'string' && VISITOR_ID_PATTERN.test(value);

export function sealVisitorId(visitorId: string) {
  const key = secretKey();
  if (!key || !isValidVisitorId(visitorId)) return undefined;
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(visitorId, 'utf8'), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), encrypted]).toString('base64url');
}

function openVisitorId(token: string) {
  const key = secretKey();
  if (!key) return undefined;
  try {
    const raw = Buffer.from(token, 'base64url');
    if (raw.length < 29) return undefined;
    const decipher = createDecipheriv('aes-256-gcm', key, raw.subarray(0, 12));
    decipher.setAuthTag(raw.subarray(12, 28));
    const visitorId = Buffer.concat([decipher.update(raw.subarray(28)), decipher.final()]).toString('utf8');
    return isValidVisitorId(visitorId) ? visitorId : undefined;
  } catch {
    return undefined;
  }
}

export function readVisitorId(request: Request) {
  const header = request.headers.get('cookie');
  if (!header) return undefined;
  for (const part of header.split(';')) {
    const separator = part.indexOf('=');
    if (separator === -1 || part.slice(0, separator).trim() !== VISITOR_COOKIE) continue;
    return openVisitorId(part.slice(separator + 1).trim());
  }
  return undefined;
}

export function visitorCookieHeader(request: Request, visitorId: string) {
  const token = sealVisitorId(visitorId);
  if (!token) return undefined;
  const secure = new URL(request.url).protocol === 'https:' || request.headers.get('x-forwarded-proto') === 'https';
  return [
    `${VISITOR_COOKIE}=${token}`,
    `Max-Age=${MAX_AGE_SECONDS}`,
    `Path=${COOKIE_PATH}`,
    'HttpOnly',
    'SameSite=Lax',
    ...(secure ? ['Secure'] : [])
  ].join('; ');
}
