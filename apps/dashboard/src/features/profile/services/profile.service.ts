import { getApiAdminConfessionsAnalytics, customInstance, DASHBOARD_API_BASE_URL } from '@bas/api/dashboard';
import type { ProfileAnalytics, ProfilePeriod, ProfileStats } from '../types';
export const getMcpServerUrl = () => `${DASHBOARD_API_BASE_URL.replace(/\/$/, '')}/mcp`;
export const loadProfileAnalytics = (days: ProfilePeriod, signal: AbortSignal) =>
  getApiAdminConfessionsAnalytics({ days: String(days) as '7' | '15' | '30' }, signal);
export const regenerateMcpKey = () =>
  customInstance<{ user: { profile: { mcpApiKey?: string | null } } }>({
    url: '/api/staff/me/mcp-key/regenerate',
    method: 'POST'
  });
export function profileStats(data: ProfileAnalytics): ProfileStats {
  const processed = data.personal.processed;
  return {
    ...data.personal,
    activeDays: data.daily.filter((day) => day.mine > 0).length,
    bestDay: Math.max(0, ...data.daily.map((day) => day.mine)),
    share: data.totals.processed ? Math.round((processed / data.totals.processed) * 100) : 0,
    dailyAverage: (processed / data.period.days).toLocaleString('vi-VN', { maximumFractionDigits: 1 }),
    title:
      processed >= 100
        ? 'Trùm cuối hàng chờ'
        : processed >= 50
          ? 'Chiến thần duyệt bài'
          : processed >= 10
            ? 'Người gác cổng tâm sự'
            : processed > 0
              ? 'Tân binh có võ'
              : 'Cao thủ đang khởi động',
    nextMilestone:
      [10, 50, 100, 250, 500, 1000].find((value) => value > processed) ?? Math.ceil((processed + 1) / 1000) * 1000
  };
}
