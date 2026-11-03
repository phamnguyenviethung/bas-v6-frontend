import { useEffect, useState } from 'react';
import { IconDeviceDesktop, IconMoon, IconSun } from '@tabler/icons-react';
import { ToggleGroup, ToggleGroupItem } from '@bas/ui/components/ui/toggle-group';
import { useTheme } from 'next-themes';

const themes = [
  { value: 'light', label: 'Sáng', Icon: IconSun },
  { value: 'dark', label: 'Tối', Icon: IconMoon },
  { value: 'system', label: 'Hệ thống', Icon: IconDeviceDesktop }
] as const;

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <ToggleGroup
      type='single'
      className='theme-toggle'
      spacing={1}
      aria-label='Giao diện'
      value={mounted ? (theme ?? 'system') : ''}
      onValueChange={(value) => {
        if (value) setTheme(value);
      }}
      disabled={!mounted}
    >
      {themes.map(({ value, label, Icon }) => (
        <ToggleGroupItem key={value} value={value} aria-label={label} title={label}>
          <Icon aria-hidden='true' stroke={1.7} />
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
