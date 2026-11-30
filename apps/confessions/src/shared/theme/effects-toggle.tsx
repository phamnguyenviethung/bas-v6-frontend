import { IconSnowflake } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { useSiteTheme } from './theme-provider';
export function EffectsToggle() {
  const { appearance, effectsOn, toggleEffects } = useSiteTheme();
  if (!appearance.decorEnabled || !appearance.effectsEnabled) return null;
  return (
    <Button
      variant='ghost'
      size='sm'
      className='seasonal-effects-toggle'
      aria-pressed={effectsOn}
      onClick={toggleEffects}
    >
      <IconSnowflake data-icon='inline-start' aria-hidden='true' />
      Hiệu ứng: {effectsOn ? 'Bật' : 'Tắt'}
    </Button>
  );
}
