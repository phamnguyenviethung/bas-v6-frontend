import { IconMoon, IconSun } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { useThemeSwitcher } from '../hooks/use-theme-switcher';

export function ThemeSwitcher() {
  const { mounted, isDark, forced, toggleTheme } = useThemeSwitcher();
  const Icon = isDark ? IconMoon : IconSun;
  return (
    <Button
      variant='outline'
      size='icon'
      className='theme-toggle'
      aria-label='Chế độ tối'
      aria-pressed={isDark}
      title={isDark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
      onClick={toggleTheme}
      disabled={!mounted || forced}
    >
      <Icon aria-hidden='true' stroke={1.7} />
    </Button>
  );
}
