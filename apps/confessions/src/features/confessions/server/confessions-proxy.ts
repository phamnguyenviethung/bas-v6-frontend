import '@tanstack/react-start/server-only';

const endpoints = {
  create: { method: 'POST', path: '/api/confessions/' },
  signature: { method: 'POST', path: '/api/confessions/upload/signature' },
  mine: { method: 'GET', path: '/api/confessions/mine' }
} as const;

const messages: Record<number, string> = {
  400: 'Yêu cầu chưa hợp lệ. Bạn thử tải lại trang nhé.',
  403: 'Yêu cầu này không được phép.',
  413: 'Nội dung gửi lên quá lớn.',
  422: 'Nội dung hoặc tệp đính kèm chưa hợp lệ. Hãy kiểm tra rồi thử lại.',
  429: 'Bạn đã gửi khá nhiều lời nhắn. Hãy đợi một chút rồi thử lại nhé.',
  500: 'Chưa lưu được confession. Nội dung của bạn vẫn được giữ lại.',
  502: 'Chưa kết nối được dịch vụ. Bạn thử lại sau một chút nhé.',
  503: 'Dịch vụ đang chưa sẵn sàng. Bạn thử lại sau nhé.',
  504: 'Dịch vụ phản hồi chậm. Bạn thử lại sau một chút nhé.'
};

function errorResponse(status: number) {
  return Response.json(
    { message: messages[status] ?? messages[502] },
    {
      status,
      headers: { 'Cache-Control': 'private, no-store' }
    }
  );
}

/** Only these three fixed upstream operations are exposed to the browser. */
export async function proxyConfessions(request: Request, endpoint: keyof typeof endpoints, clientIp?: string) {
  const operation = endpoints[endpoint];
  if (request.method !== operation.method) return new Response(null, { status: 405 });
  const incoming = new URL(request.url);
  const origin = request.headers.get('origin');
  if (operation.method === 'POST' && origin && origin !== incoming.origin) return errorResponse(403);

  // Read runtime configuration per request; it must never enter the client build.
  const backend = process.env.BACKEND_API_URL;
  if (!backend) return errorResponse(503);
  let upstream: URL;
  try {
    upstream = new URL(operation.path, backend);
    if (!['http:', 'https:'].includes(upstream.protocol)) return errorResponse(503);
  } catch {
    return errorResponse(503);
  }

  if (endpoint === 'mine') {
    for (const name of ['visitorId', 'cursor', 'limit']) {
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
  if (endpoint === 'create') {
    if (!request.headers.get('content-type')?.includes('application/json')) return errorResponse(400);
    body = await request.text();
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
    if (!response.ok) return errorResponse(messages[response.status] ? response.status : 502);
    // Re-encode JSON and drop upstream headers (including redirects and URLs).
    return Response.json(await response.json(), {
      status: response.status,
      headers: { 'Cache-Control': 'private, no-store' }
    });
  } catch (error) {
    return errorResponse(error instanceof Error && error.name === 'TimeoutError' ? 504 : 502);
  }
}
