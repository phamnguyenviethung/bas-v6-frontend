import { isThemeId, type ThemeId } from '@/shared/theme/types';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue
} from '@bas/ui/components/ui/select';
import { themeGroups, type ThemeOption } from './theme-options';

function ThemeChip({ option }: { option: ThemeOption }) {
  const { id, Icon } = option;
  return (
    <span className={`appearance-swatch appearance-swatch-${id} theme-chip`} aria-hidden='true'>
      <Icon />
      <span />
      <span />
      <span />
    </span>
  );
}

export interface ThemeSelectProps {
  id?: string;
  value: ThemeId;
  onChange: (id: ThemeId) => void;
  disabled?: boolean;
  ariaLabel: string;
  /** One line under each name; omit for a compact picker. */
  descriptions?: Record<ThemeId, string>;
}

export function ThemeSelect({ id, value, onChange, disabled, ariaLabel, descriptions }: ThemeSelectProps) {
  return (
    <Select
      value={value}
      onValueChange={(next) => {
        if (isThemeId(next)) onChange(next);
      }}
      disabled={disabled}
    >
      <SelectTrigger
        id={id}
        aria-label={ariaLabel}
        className='theme-select-trigger'
        data-compact={descriptions ? undefined : 'true'}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent className='theme-select-content' position='popper' align='start'>
        {themeGroups.map((group, index) => (
          <SelectGroup key={group.key}>
            {index > 0 && <SelectSeparator />}
            <SelectLabel className='theme-select-label'>{group.label}</SelectLabel>
            {group.options.map((option) => (
              <SelectItem key={option.id} value={option.id} className='theme-select-item' aria-label={option.ariaLabel}>
                <ThemeChip option={option} />
                <span className='theme-select-text'>
                  <span className='theme-select-name'>{option.name}</span>
                  {descriptions && <span className='theme-select-description'>{descriptions[option.id]}</span>}
                </span>
              </SelectItem>
            ))}
          </SelectGroup>
        ))}
      </SelectContent>
    </Select>
  );
}
