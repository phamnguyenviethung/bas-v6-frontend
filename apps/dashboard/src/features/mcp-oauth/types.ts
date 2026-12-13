export interface OAuthRequestDetails {
  id: string;
  clientId: string;
  clientName: string;
  clientUri: string | null;
  logoUri: string | null;
  redirectUri: string;
  scope: string;
  expiresAt: string;
}

export interface McpConnectionItem {
  id: string;
  clientId: string;
  clientName: string;
  clientUri: string | null;
  scope: string;
  createdAt: string;
  lastUsedAt: string | null;
  expiresAt: string;
}

export interface RedirectTargetSummary {
  label: string;
  scheme: string;
  isCustomScheme: boolean;
}

export interface CompletedOAuthDecision {
  url: string;
  decision: 'approved' | 'denied';
  target: RedirectTargetSummary;
}
