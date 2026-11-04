import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { IconMoon, IconSun } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';

export function ThemeToggle({ variant = 'outline' }: { variant?: 'outline' | 'ghost' }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === 'dark';
  const Icon = isDark ? IconSun : IconMoon;
  const label = isDark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối';
  return (
    <Button
      type='button'
      variant={variant}
      size='icon'
      aria-label='Chế độ tối'
      aria-pressed={isDark}
      title={label}
      disabled={!mounted}
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
    >
      <Icon aria-hidden='true' stroke={1.7} />
    </Button>
  );
}
