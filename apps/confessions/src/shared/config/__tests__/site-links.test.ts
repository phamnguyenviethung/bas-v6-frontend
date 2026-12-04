import { afterEach, describe, expect, test } from 'bun:test';
import { normalizeExternalUrl } from '../site-links';
import { readFanpageUrl, readWorkspaceUrl } from '../site-links-server';

const originalWorkspaceUrl = process.env.WORKSPACE_URL;
const originalViteWorkspaceUrl = process.env.VITE_WORKSPACE_URL;
const originalFanpageUrl = process.env.FANPAGE_URL;

afterEach(() => {
  if (originalWorkspaceUrl === undefined) delete process.env.WORKSPACE_URL;
  else process.env.WORKSPACE_URL = originalWorkspaceUrl;
  if (originalViteWorkspaceUrl === undefined) delete process.env.VITE_WORKSPACE_URL;
  else process.env.VITE_WORKSPACE_URL = originalViteWorkspaceUrl;
  if (originalFanpageUrl === undefined) delete process.env.FANPAGE_URL;
  else process.env.FANPAGE_URL = originalFanpageUrl;
});

describe('site link configuration', () => {
  test('accepts valid http/https URLs and trims surrounding whitespace', () => {
    expect(normalizeExternalUrl('  https://bas.example.com/workspace  ')).toBe('https://bas.example.com/workspace');
    expect(normalizeExternalUrl('http://localhost:3000')).toBe('http://localhost:3000/');
  });

  test('rejects blank, malformed, and non-HTTP URLs', () => {
    expect(normalizeExternalUrl(undefined)).toBeNull();
    expect(normalizeExternalUrl('   ')).toBeNull();
    expect(normalizeExternalUrl('not a url')).toBeNull();
    expect(normalizeExternalUrl('javascript:alert(1)')).toBeNull();
    expect(normalizeExternalUrl('file:///etc/passwd')).toBeNull();
  });

  test('reads WORKSPACE_URL from process.env and falls back to VITE_WORKSPACE_URL', () => {
    delete process.env.WORKSPACE_URL;
    delete process.env.VITE_WORKSPACE_URL;
    expect(readWorkspaceUrl()).toBeNull();

    process.env.VITE_WORKSPACE_URL = 'https://vite.example.com';
    expect(readWorkspaceUrl()).toBe('https://vite.example.com/');

    process.env.WORKSPACE_URL = 'https://workspace.example.com';
    expect(readWorkspaceUrl()).toBe('https://workspace.example.com/');
  });

  test('reads FANPAGE_URL and hides the link when it is missing or unsafe', () => {
    delete process.env.FANPAGE_URL;
    expect(readFanpageUrl()).toBeNull();
    process.env.FANPAGE_URL = 'javascript:alert(1)';
    expect(readFanpageUrl()).toBeNull();
    process.env.FANPAGE_URL = ' https://www.facebook.com/bas.confession ';
    expect(readFanpageUrl()).toBe('https://www.facebook.com/bas.confession');
  });
});
