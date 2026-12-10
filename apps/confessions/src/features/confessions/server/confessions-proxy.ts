import '@tanstack/react-start/server-only';
import { SESSION_VISITOR } from '../constants';
import { isVisitorCookieConfigured, readVisitorId } from './visitor-cookie';

const endpoints = {
  create: { method: 'POST', path: '/api/confessions/' },
  signature: { method: 'POST', path: '/api/confessions/upload/signature' },
  mine: { method: 'GET', path: '/api/confessions/mine' },
  hide: { method: 'POST', path: '/api/confessions/mine/:id/hide' },
  cancel: { method: 'POST', path: '/api/confessions/mine/:id/cancel' },
  feedback: { method: 'POST', path: '/api/feedback' }
} as const;

type Endpoint = keyof typeof endpoints;
const idEndpoints: ReadonlySet<Endpoint> = new Set(['hide', 'cancel']);

const CONFESSION_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const messages: Record<number, string> = {
  400: 'Yêu cầu chưa hợp lệ. Bạn thử tải lại trang nhé.',
  403: 'Yêu cầu này không được phép.',
  404: 'Không tìm thấy confession này. Có thể nó đã được ẩn.',
  409: 'Confession này đã được duyệt nên không thể huỷ nữa.',
  413: 'Nội dung gửi lên quá lớn.',
  422: 'Nội dung hoặc tệp đính kèm chưa hợp lệ. Hãy kiểm tra rồi thử lại.',
  429: 'Bạn đã gửi khá nhiều lời nhắn. Hãy đợi một chút rồi thử lại nhé.',
  500: 'Chưa lưu được confession. Nội dung của bạn vẫn được giữ lại.',
  502: 'Chưa kết nối được dịch vụ. Bạn thử lại sau một chút nhé.',
  503: 'Dịch vụ đang chưa sẵn sàng. Bạn thử lại sau nhé.',
  504: 'Dịch vụ phản hồi chậm. Bạn thử lại sau một chút nhé.'
};

const feedbackMessages: Partial<Record<number, string>> = {
  422: 'Đánh giá hoặc lời nhắn chưa hợp lệ. Hãy kiểm tra rồi thử lại nhé.',
  429: 'Bạn đã gửi góp ý hơi nhiều lần. Hãy đợi một chút rồi thử lại nhé.',
  500: 'Chưa lưu được góp ý lúc này. Bạn thử gửi lại nhé.'
};

function errorResponse(status: number, endpoint?: Endpoint) {
  const message = (endpoint === 'feedback' ? feedbackMessages[status] : undefined) ?? messages[status] ?? messages[502];
  return Response.json(
    { message },
    {
      status,
      headers: { 'Cache-Control': 'private, no-store' }
    }
  );
}

const PUBLIC_CONFESSION_KEYS = ['id', 'content', 'status', 'statusAppliedAt', 'statusAppliedBy', 'createdAt'] as const;
const PUBLIC_MEDIA_KEYS = ['id', 'type', 'url', 'bytes', 'position'] as const;
const PUBLIC_FEEDBACK_KEYS = ['id', 'rating', 'message', 'createdAt'] as const;

function pickPresent(source: Record<string, unknown>, keys: readonly string[]) {
  const result: Record<string, unknown> = {};
  for (const key of keys) {
    if (key in source) result[key] = source[key];
  }
  return result;
}

function sanitizePublicConfession(value: unknown) {
  if (!value || typeof value !== 'object') return value;
  const source = value as Record<string, unknown>;
  const sanitized = pickPresent(source, PUBLIC_CONFESSION_KEYS);
  if (sanitized.statusAppliedBy && typeof sanitized.statusAppliedBy === 'object') {
    sanitized.statusAppliedBy = pickPresent(sanitized.statusAppliedBy as Record<string, unknown>, ['kind', 'nickname']);
  }
  if (Array.isArray(source.media)) {
    sanitized.media = source.media.map((item) =>
      item && typeof item === 'object' ? pickPresent(item as Record<string, unknown>, PUBLIC_MEDIA_KEYS) : item
    );
  }
  return sanitized;
}

function sanitizeUpstreamPayload(endpoint: Endpoint, payload: unknown) {
  if (endpoint === 'create') return sanitizePublicConfession(payload);
  if (endpoint === 'feedback' && payload && typeof payload === 'object') {
    return pickPresent(payload as Record<string, unknown>, PUBLIC_FEEDBACK_KEYS);
  }
  if (endpoint === 'mine' && payload && typeof payload === 'object') {
    const page = payload as Record<string, unknown>;
    return {
      ...page,
      items: Array.isArray(page.items) ? page.items.map(sanitizePublicConfession) : page.items
    };
  }
  return payload;
}

/** Only these fixed upstream operations are exposed to the browser. */
export async function proxyConfessions(request: Request, endpoint: Endpoint, clientIp?: string, confessionId?: string) {
  const operation = endpoints[endpoint];
  if (request.method !== operation.method) return new Response(null, { status: 405 });
  const incoming = new URL(request.url);
  const origin = request.headers.get('origin');
  if (operation.method === 'POST' && origin && origin !== incoming.origin) return errorResponse(403);

  // Read runtime configuration per request; it must never enter the client build.
  const backend = process.env.BACKEND_API_URL;
  if (!backend) return errorResponse(503);
  let path: string = operation.path;
  if (idEndpoints.has(endpoint)) {
    if (!confessionId || !CONFESSION_ID.test(confessionId)) return errorResponse(400);
    path = path.replace(':id', encodeURIComponent(confessionId));
  }
  let upstream: URL;
  try {
    upstream = new URL(path, backend);
    if (!['http:', 'https:'].includes(upstream.protocol)) return errorResponse(503);
  } catch {
    return errorResponse(503);
  }

  // The visitor identity only ever comes from the encrypted cookie, never from browser-supplied fields.
  const visitorId = readVisitorId(request);
  const missingVisitor = () =>
    Response.json(
      { message: 'Có lỗi xảy ra.' },
      {
        status: isVisitorCookieConfigured() ? 400 : 503,
        headers: { 'Cache-Control': 'private, no-store' }
      }
    );

  if (endpoint === 'mine' || idEndpoints.has(endpoint)) {
    if (!visitorId) return missingVisitor();
    upstream.searchParams.set('visitorId', visitorId);
  }
  if (endpoint === 'mine') {
    for (const name of ['cursor', 'limit']) {
      const value = incoming.searchParams.get(name);
      if (value !== null) upstream.searchParams.set(name, value);
    }
  }

  const headers = new Headers({ Accept: 'application/json' });
  const userAgent = request.headers.get('user-agent');
  if (userAgent) headers.set('user-agent', userAgent);
  if (clientIp) headers.set('x-forwarded-for', clientIp);
  // Do not forward browser-supplied forwarding headers, cookies or credentials.
  let body: string | undefined;
  if (endpoint === 'create' || endpoint === 'feedback') {
    if (!request.headers.get('content-type')?.includes('application/json')) return errorResponse(400, endpoint);
    let payload: unknown;
    try {
      payload = await request.json();
    } catch {
      return errorResponse(400, endpoint);
    }
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return errorResponse(400, endpoint);
    const { visitorId: marker, ...rest } = payload as Record<string, unknown>;
    if (endpoint === 'create') {
      if (marker === SESSION_VISITOR && !visitorId) return missingVisitor();
      body = JSON.stringify(marker === SESSION_VISITOR ? { ...rest, visitorId } : rest);
    } else {
      body = JSON.stringify(visitorId ? { ...rest, visitorId } : rest);
    }
    headers.set('Content-Type', 'application/json');
  }

  try {
    const response = await fetch(upstream, {
      method: operation.method,
      headers,
      body,
      redirect: 'manual',
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(30_000)])
    });
    if (!response.ok) return errorResponse(messages[response.status] ? response.status : 502, endpoint);
    if (idEndpoints.has(endpoint))
      return new Response(null, { status: 204, headers: { 'Cache-Control': 'private, no-store' } });
    // Re-encode JSON, drop upstream headers and strip any internal/tracking metadata.
    return Response.json(sanitizeUpstreamPayload(endpoint, await response.json()), {
      status: response.status,
      headers: { 'Cache-Control': 'private, no-store' }
    });
  } catch (error) {
    return errorResponse(error instanceof Error && error.name === 'TimeoutError' ? 504 : 502, endpoint);
  }
}
