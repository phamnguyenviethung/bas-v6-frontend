import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';

export function useThemeSwitcher() {
  const { resolvedTheme, setTheme, forcedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === 'dark';
  return {
    mounted,
    isDark,
    forced: Boolean(forcedTheme),
    toggleTheme: () => {
      if (!forcedTheme) setTheme(isDark ? 'light' : 'dark');
    }
  };
}
