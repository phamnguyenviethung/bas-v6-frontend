import { createContext, useContext, useEffect, type ReactNode } from 'react';
import { defaultAppearance, themePresets, type DashboardAppearance } from './types';
import { useDashboardAppearanceState } from './use-appearance';
import { useSeasonalEffects } from './use-effects';

interface DashboardAppearanceContextValue {
  appearance: DashboardAppearance;
  effectsOn: boolean;
  paused: boolean;
  applyAppearance: (next: DashboardAppearance) => void;
}

const DashboardAppearanceContext = createContext<DashboardAppearanceContextValue>({
  appearance: defaultAppearance,
  effectsOn: false,
  paused: true,
  applyAppearance: () => {}
});

export const useDashboardAppearance = () => useContext(DashboardAppearanceContext);

export function DashboardAppearanceProvider({ children }: { children: ReactNode }) {
  const { appearance, applyAppearance } = useDashboardAppearanceState();
  const effectsOn = appearance.decorEnabled && appearance.effectsEnabled && themePresets[appearance.themeId].effects;
  const { paused } = useSeasonalEffects(effectsOn);

  useEffect(() => {
    document.documentElement.dataset.dashboardTheme = appearance.themeId;
    document.documentElement.dataset.dashboardDecor = appearance.decorEnabled ? 'on' : 'off';
    document.documentElement.dataset.seasonalMotion = effectsOn && !paused ? 'on' : 'off';
  }, [appearance.themeId, appearance.decorEnabled, effectsOn, paused]);

  return (
    <DashboardAppearanceContext.Provider value={{ appearance, effectsOn, paused, applyAppearance }}>
      {children}
    </DashboardAppearanceContext.Provider>
  );
}
