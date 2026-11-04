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
