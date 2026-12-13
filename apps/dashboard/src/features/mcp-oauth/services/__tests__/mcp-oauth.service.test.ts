import { expect, test } from 'bun:test';
import { describeRedirectTarget, formatAuthorizeErrorMessage, getMcpServerUrl } from '../mcp-oauth.service';

test('describeRedirectTarget distinguishes web origins and native app URI schemes', () => {
  expect(describeRedirectTarget('http://127.0.0.1:41234/callback')).toEqual({
    label: '127.0.0.1:41234',
    scheme: 'http',
    isCustomScheme: false
  });
  expect(describeRedirectTarget('https://claude.ai/api/mcp/auth_callback')).toEqual({
    label: 'claude.ai',
    scheme: 'https',
    isCustomScheme: false
  });
  expect(describeRedirectTarget('cursor://anysphere.cursor-retrieval/oauth/callback')).toEqual({
    label: 'cursor://anysphere.cursor-retrieval',
    scheme: 'cursor',
    isCustomScheme: true
  });
});

test('getMcpServerUrl appends /mcp cleanly to DASHBOARD_API_BASE_URL', () => {
  expect(getMcpServerUrl().endsWith('/mcp')).toBe(true);
});

test('formatAuthorizeErrorMessage produces friendly Vietnamese errors', () => {
  expect(formatAuthorizeErrorMessage(undefined, 'invalid_client', 'bad')).toContain('Ứng dụng AI');
  expect(formatAuthorizeErrorMessage({ response: { status: 410 } })).toContain('hết hạn');
});
