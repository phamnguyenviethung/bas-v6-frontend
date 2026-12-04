import { afterEach, describe, expect, test } from 'bun:test';
import { normalizeWorkspaceUrl } from '../workspace-url';
import { readWorkspaceUrl } from '../workspace-url-server';

const originalWorkspaceUrl = process.env.WORKSPACE_URL;
const originalViteWorkspaceUrl = process.env.VITE_WORKSPACE_URL;

afterEach(() => {
  if (originalWorkspaceUrl === undefined) delete process.env.WORKSPACE_URL;
  else process.env.WORKSPACE_URL = originalWorkspaceUrl;
  if (originalViteWorkspaceUrl === undefined) delete process.env.VITE_WORKSPACE_URL;
  else process.env.VITE_WORKSPACE_URL = originalViteWorkspaceUrl;
});

describe('workspace URL configuration', () => {
  test('accepts valid http/https URLs and trims surrounding whitespace', () => {
    expect(normalizeWorkspaceUrl('  https://bas.example.com/workspace  ')).toBe('https://bas.example.com/workspace');
    expect(normalizeWorkspaceUrl('http://localhost:3000')).toBe('http://localhost:3000/');
  });

  test('rejects blank, malformed, and non-HTTP URLs', () => {
    expect(normalizeWorkspaceUrl(undefined)).toBeNull();
    expect(normalizeWorkspaceUrl('   ')).toBeNull();
    expect(normalizeWorkspaceUrl('not a url')).toBeNull();
    expect(normalizeWorkspaceUrl('javascript:alert(1)')).toBeNull();
    expect(normalizeWorkspaceUrl('file:///etc/passwd')).toBeNull();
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
});
