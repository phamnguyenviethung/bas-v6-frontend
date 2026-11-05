import type { GetApiAdminConfessionsAnalytics200 } from '@bas/api/dashboard';
export type ProfilePeriod = 7 | 15 | 30;
export type ProfileAnalytics = GetApiAdminConfessionsAnalytics200;
export type ProfileStats = {
  processed: number;
  published: number;
  hidden: number;
  rejected: number;
  activeDays: number;
  bestDay: number;
  share: number;
  dailyAverage: string;
  title: string;
  nextMilestone: number;
};
