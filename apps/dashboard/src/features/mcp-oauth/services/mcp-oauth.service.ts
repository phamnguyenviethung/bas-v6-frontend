import {
  DASHBOARD_API_BASE_URL,
  deleteApiMcpOauthConnectionsById,
  getApiMcpOauthConnections,
  getApiMcpOauthRequestsById,
  postApiMcpOauthRequestsByIdApprove,
  postApiMcpOauthRequestsByIdDeny
} from '@bas/api/dashboard';
import { dashboardErrorMessage, dashboardErrorStatus } from '@/shared/services/error-message';
import type { McpConnectionItem, OAuthRequestDetails, RedirectTargetSummary } from '../types';

export const getMcpServerUrl = () => `${DASHBOARD_API_BASE_URL.replace(/\/+$/, '')}/mcp`;

export function fetchOAuthRequest(id: string, signal?: AbortSignal): Promise<OAuthRequestDetails> {
  return getApiMcpOauthRequestsById(id, signal);
}

export function approveOAuthRequest(id: string): Promise<{ redirectUrl: string }> {
  return postApiMcpOauthRequestsByIdApprove(id);
}

export function denyOAuthRequest(id: string): Promise<{ redirectUrl: string }> {
  return postApiMcpOauthRequestsByIdDeny(id);
}

export async function fetchMcpConnections(signal?: AbortSignal): Promise<McpConnectionItem[]> {
  const res = await getApiMcpOauthConnections(signal);
  return res.connections;
}

export function revokeMcpConnection(id: string): Promise<{ success: boolean }> {
  return deleteApiMcpOauthConnectionsById(id);
}

export function describeRedirectTarget(redirectUri: string): RedirectTargetSummary {
  try {
    const parsed = new URL(redirectUri);
    const scheme = parsed.protocol.replace(/:$/, '').toLowerCase();
    const isCustomScheme = scheme !== 'http' && scheme !== 'https';
    const hostOrPath = parsed.host || parsed.pathname.replace(/^\/+/, '') || redirectUri;
    return {
      label: isCustomScheme ? `${scheme}://${hostOrPath}` : hostOrPath,
      scheme,
      isCustomScheme
    };
  } catch {
    return { label: redirectUri, scheme: 'unknown', isCustomScheme: false };
  }
}

export function formatAuthorizeErrorMessage(
  queryError?: unknown,
  urlError?: string,
  urlErrorDescription?: string
): string | undefined {
  if (urlError) {
    if (urlError === 'invalid_client') return 'Ứng dụng AI chưa đăng ký hoặc mã định danh không hợp lệ.';
    if (urlError === 'invalid_request') return 'Yêu cầu xác thực không hợp lệ hoặc địa chỉ chuyển hướng không khớp.';
    return urlErrorDescription || 'Yêu cầu xác thực không hợp lệ.';
  }
  if (!queryError) return undefined;
  const status = dashboardErrorStatus(queryError);
  if (status === 410 || status === 404) {
    return 'Yêu cầu cấp quyền không tồn tại hoặc đã hết hạn. Hãy bắt đầu kết nối lại từ ứng dụng AI.';
  }
  if (status === 403) {
    return 'Tài khoản của bạn chưa hoàn tất thiết lập hoặc không còn quyền truy cập.';
  }
  return dashboardErrorMessage(queryError);
}
