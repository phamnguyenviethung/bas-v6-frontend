import { createContext, useContext, useEffect, type ReactNode } from 'react';
import type { SiteAppearance } from './types';
import { defaultAppearance, themePresets } from './types';
import { useAppearance } from './use-appearance';
import { useSeasonalEffects } from './use-effects';
const ThemeContext = createContext({
  appearance: defaultAppearance,
  effectsOn: false,
  paused: true,
  toggleEffects: () => {}
});
export const useSiteTheme = () => useContext(ThemeContext);
export function SiteThemeProvider({
  initial,
  preview,
  children
}: {
  initial: SiteAppearance | null;
  preview: boolean;
  children: ReactNode;
}) {
  const appearance = useAppearance(initial, preview);
  const effects = useSeasonalEffects(
    preview,
    appearance.decorEnabled && appearance.effectsEnabled && themePresets[appearance.themeId].effects
  );
  const effectsOn = appearance.decorEnabled && appearance.effectsEnabled && effects.enabled;
  useEffect(() => {
    document.documentElement.dataset.siteTheme = appearance.themeId;
    document.documentElement.dataset.siteDecor = appearance.decorEnabled ? 'on' : 'off';
    document.documentElement.dataset.seasonalMotion = effectsOn && !effects.paused ? 'on' : 'off';
  });
  return (
    <ThemeContext.Provider value={{ appearance, effectsOn, paused: effects.paused, toggleEffects: effects.toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}
