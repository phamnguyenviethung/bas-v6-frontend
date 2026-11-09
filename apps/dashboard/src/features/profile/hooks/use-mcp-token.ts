import { useState } from 'react';
import type { DashboardUser } from '@/shared/types';
import { regenerateMcpKey, getMcpServerUrl } from '../services/profile.service';

export function useMcpToken(user: DashboardUser) {
  const [apiKey, setApiKey] = useState<string | null>(user.profile.mcpApiKey ?? null);
  const [showKey, setShowKey] = useState(false);
  const [copiedKey, setCopiedKey] = useState(false);
  const [copiedConfig, setCopiedConfig] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [confirmingRegen, setConfirmingRegen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const displayKey = apiKey || 'Đang tạo khóa...';
  const mcpUrl = getMcpServerUrl();

  const claudeConfig = JSON.stringify(
    {
      mcpServers: {
        'bas-confessions': {
          url: mcpUrl,
          headers: {
            Authorization: `Bearer ${apiKey || 'YOUR_KEY_HERE'}`
          }
        }
      }
    },
    null,
    2
  );

  const copyKey = async () => {
    if (!apiKey) return;
    try {
      await navigator.clipboard.writeText(apiKey);
      setCopiedKey(true);
      setTimeout(() => setCopiedKey(false), 2000);
    } catch {
      setError('Không thể tự động sao chép vào clipboard');
    }
  };

  const copyClaudeConfig = async () => {
    if (!apiKey) return;
    try {
      await navigator.clipboard.writeText(claudeConfig);
      setCopiedConfig(true);
      setTimeout(() => setCopiedConfig(false), 2000);
    } catch {
      setError('Không thể tự động sao chép vào clipboard');
    }
  };

  const triggerRegenerate = async () => {
    setIsRegenerating(true);
    setError(null);
    try {
      const res = await regenerateMcpKey();
      if (res.user.profile.mcpApiKey) {
        setApiKey(res.user.profile.mcpApiKey);
      }
      setConfirmingRegen(false);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Lỗi khi tạo lại khóa mới');
    } finally {
      setIsRegenerating(false);
    }
  };

  return {
    apiKey,
    displayKey,
    showKey,
    setShowKey,
    copiedKey,
    copiedConfig,
    isRegenerating,
    confirmingRegen,
    setConfirmingRegen,
    error,
    copyKey,
    copyClaudeConfig,
    triggerRegenerate
  };
}
