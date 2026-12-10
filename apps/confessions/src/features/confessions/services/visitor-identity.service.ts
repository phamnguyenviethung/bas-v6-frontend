let identification: Promise<string> | undefined;

const BAS_SESSION_URL = '/api/confessions/bas';
const SESSION_ERROR_MESSAGE = 'Có lỗi xảy ra.';

/** One FingerprintJS calculation shared by all hydrated routes. */
export function identifyVisitor(): Promise<string> {
  if (typeof window === 'undefined') return Promise.reject(new Error(SESSION_ERROR_MESSAGE));
  identification ??= import('@fingerprintjs/fingerprintjs')
    .then((FingerprintJS) => FingerprintJS.load({ monitoring: false }))
    .then((agent) => agent.get())
    .then(({ visitorId }) => {
      if (!visitorId) throw new Error(SESSION_ERROR_MESSAGE);
      return visitorId;
    })
    .catch((error: unknown) => {
      identification = undefined;
      throw error;
    });
  return identification;
}

/** Ensures the HttpOnly visitor cookie exists; the fingerprint is sent once, only when the cookie is missing. */
export async function ensureVisitorSession(): Promise<true> {
  const check = await fetch(BAS_SESSION_URL, { headers: { Accept: 'application/json' } });
  if (!check.ok) throw new Error(SESSION_ERROR_MESSAGE);
  if (((await check.json()) as { ready?: boolean }).ready) return true;

  const visitorId = await identifyVisitor();
  const claim = await fetch(BAS_SESSION_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ visitorId })
  });
  if (!claim.ok) throw new Error(SESSION_ERROR_MESSAGE);
  return true;
}
