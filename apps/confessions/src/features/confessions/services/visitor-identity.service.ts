let identification: Promise<string> | undefined;

/** One FingerprintJS calculation shared by all hydrated routes. */
export function identifyVisitor(): Promise<string> {
  if (typeof window === 'undefined') return Promise.reject(new Error('Browser identity is not available during SSR'));
  identification ??= import('@fingerprintjs/fingerprintjs')
    .then((FingerprintJS) => FingerprintJS.load({ monitoring: false }))
    .then((agent) => agent.get())
    .then(({ visitorId }) => {
      if (!visitorId) throw new Error('Could not identify this browser');
      return visitorId;
    })
    .catch((error: unknown) => {
      identification = undefined;
      throw error;
    });
  return identification;
}

const IDENTITY_URL = '/api/confessions/identity';

/** Ensures the HttpOnly visitor cookie exists; the fingerprint is sent once, only when the cookie is missing. */
export async function ensureVisitorSession(): Promise<true> {
  const check = await fetch(IDENTITY_URL, { headers: { Accept: 'application/json' } });
  if (!check.ok) throw new Error('Could not check this browser');
  if (((await check.json()) as { ready?: boolean }).ready) return true;

  const visitorId = await identifyVisitor();
  const claim = await fetch(IDENTITY_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ visitorId })
  });
  if (!claim.ok) throw new Error('Could not identify this browser');
  return true;
}
