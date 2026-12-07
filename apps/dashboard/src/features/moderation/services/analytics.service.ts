import { getApiAdminConfessionsAnalytics } from '@bas/api/dashboard';
import type { AnalyticsPeriod } from '../analytics';
export const loadAnalytics = (days: AnalyticsPeriod, signal: AbortSignal) =>
  getApiAdminConfessionsAnalytics({ days: String(days) as '1' | '7' | '15' | '30' | '90' }, signal);
