import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';

export function useThemeSwitcher() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === 'dark';
  return { mounted, isDark, toggleTheme: () => setTheme(isDark ? 'light' : 'dark') };
}
