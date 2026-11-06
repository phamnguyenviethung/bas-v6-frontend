import { useState } from 'react';
import type { DashboardUser } from '@/shared/types';
import { pickWelcome, previousWelcomeLang, rememberWelcomeLang, welcomeName } from '../services/welcome.service';
import type { WelcomeBannerModel } from '../types';

export function useWelcomeBanner(user: DashboardUser): WelcomeBannerModel {
  const [welcome] = useState(() => {
    const picked = pickWelcome(Math.random, previousWelcomeLang());
    rememberWelcomeLang(picked.greeting.lang);
    return picked;
  });
  return { ...welcome, nickname: welcomeName(user) };
}
