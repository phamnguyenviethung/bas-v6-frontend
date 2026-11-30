import { afterEach, describe, expect, test } from 'bun:test';
import { clientIp } from '../client-ip';

const originalTrustProxy = process.env.TRUST_PROXY;
const originalVercel = process.env.VERCEL;

afterEach(() => {
  if (originalTrustProxy === undefined) delete process.env.TRUST_PROXY;
  else process.env.TRUST_PROXY = originalTrustProxy;
  if (originalVercel === undefined) delete process.env.VERCEL;
  else process.env.VERCEL = originalVercel;
});

describe('clientIp', () => {
  test('ignores forwarded headers when proxy trust is disabled', () => {
    delete process.env.TRUST_PROXY;
    delete process.env.VERCEL;
    const request = new Request('https://confessions.example/api/confessions/', {
      headers: {
        'x-forwarded-for': '203.0.113.10',
        'x-vercel-forwarded-for': '203.0.113.11'
      }
    });
    expect(clientIp(request)).toBeUndefined();
  });

  test('prefers x-vercel-forwarded-for when running on Vercel', () => {
    delete process.env.TRUST_PROXY;
    process.env.VERCEL = '1';
    const request = new Request('https://confessions.example/api/confessions/', {
      headers: {
        'x-vercel-forwarded-for': '198.51.100.7, 10.0.0.1',
        'x-forwarded-for': '203.0.113.10'
      }
    });
    expect(clientIp(request)).toBe('198.51.100.7');
  });

  test('reads x-forwarded-for when TRUST_PROXY is true', () => {
    delete process.env.VERCEL;
    process.env.TRUST_PROXY = 'true';
    const request = new Request('https://confessions.example/api/confessions/', {
      headers: { 'x-forwarded-for': '203.0.113.25, 10.0.0.2' }
    });
    expect(clientIp(request)).toBe('203.0.113.25');
  });

  test('falls back to loopback for local hostnames', () => {
    delete process.env.TRUST_PROXY;
    delete process.env.VERCEL;
    expect(clientIp(new Request('http://localhost:5234/api/confessions/'))).toBe('127.0.0.1');
  });
});
