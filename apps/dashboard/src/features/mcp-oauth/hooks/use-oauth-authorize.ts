import { useState } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { dashboardErrorMessage } from '@/shared/services/error-message';
import {
  approveOAuthRequest,
  denyOAuthRequest,
  describeRedirectTarget,
  fetchOAuthRequest,
  formatAuthorizeErrorMessage
} from '../services/mcp-oauth.service';
import type { CompletedOAuthDecision, OAuthRequestDetails, RedirectTargetSummary } from '../types';

export interface OAuthAuthorizeModel {
  loading: boolean;
  request?: OAuthRequestDetails;
  redirectTarget?: RedirectTargetSummary;
  errorMessage?: string;
  actionError?: string;
  pendingDecision: 'approve' | 'deny' | null;
  completed: CompletedOAuthDecision | null;
  approve: () => void;
  deny: () => void;
}

export function useOAuthAuthorize({
  requestId,
  urlError,
  urlErrorDescription,
  enabled
}: {
  requestId?: string;
  urlError?: string;
  urlErrorDescription?: string;
  enabled: boolean;
}): OAuthAuthorizeModel {
  const [completed, setCompleted] = useState<CompletedOAuthDecision | null>(null);
  const [actionError, setActionError] = useState<string | undefined>();

  const requestQuery = useQuery({
    queryKey: ['mcp-oauth', 'request', requestId],
    queryFn: ({ signal }) => fetchOAuthRequest(requestId!, signal),
    enabled: enabled && Boolean(requestId) && !urlError && !completed,
    retry: false
  });

  const redirectWithDecision = (redirectUrl: string, decision: 'approved' | 'denied') => {
    setCompleted({
      url: redirectUrl,
      decision,
      target: describeRedirectTarget(redirectUrl)
    });
    window.location.assign(redirectUrl);
  };

  const approveMutation = useMutation({
    mutationFn: () => approveOAuthRequest(requestId!),
    onMutate: () => setActionError(undefined),
    onSuccess: (res) => redirectWithDecision(res.redirectUrl, 'approved'),
    onError: (err) => setActionError(dashboardErrorMessage(err))
  });

  const denyMutation = useMutation({
    mutationFn: () => denyOAuthRequest(requestId!),
    onMutate: () => setActionError(undefined),
    onSuccess: (res) => redirectWithDecision(res.redirectUrl, 'denied'),
    onError: (err) => setActionError(dashboardErrorMessage(err))
  });

  const missingRequestError =
    !requestId && !urlError && !completed
      ? 'Thiếu mã yêu cầu xác thực. Hãy mở kết nối từ ứng dụng AI hỗ trợ MCP.'
      : undefined;

  const errorMessage =
    missingRequestError ?? formatAuthorizeErrorMessage(requestQuery.error, urlError, urlErrorDescription);

  const pendingDecision = approveMutation.isPending ? 'approve' : denyMutation.isPending ? 'deny' : null;

  return {
    loading: enabled && Boolean(requestId) && !urlError && !completed && requestQuery.isPending,
    request: requestQuery.data,
    redirectTarget: requestQuery.data ? describeRedirectTarget(requestQuery.data.redirectUri) : undefined,
    errorMessage,
    actionError,
    pendingDecision,
    completed,
    approve: () => {
      if (requestId && !pendingDecision) approveMutation.mutate();
    },
    deny: () => {
      if (requestId && !pendingDecision) denyMutation.mutate();
    }
  };
}
