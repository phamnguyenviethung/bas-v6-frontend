import { useState, type CSSProperties } from 'react';
import {
  IconCheck,
  IconChevronDown,
  IconColorPicker,
  IconMoon,
  IconRotateClockwise,
  IconSearch,
  IconSun
} from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import {
  ColorArea,
  ColorField,
  ColorPickerRoot,
  ColorSlider,
  ColorSwatch,
  parseColor
} from '@bas/ui/components/ui/color-picker';
import { Input } from '@bas/ui/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@bas/ui/components/ui/popover';
import {
  CATEGORY_ICON_GROUPS,
  getCategoryIconEntry,
  searchCategoryIcons
} from '../category-icons';
import {
  CATEGORY_COLOR_SWATCHES,
  CATEGORY_PRESETS,
  CATEGORY_STYLE_OPTIONS,
  categoryAccentCssVars,
  findMatchingPreset,
  normalizeCategoryStyle,
  normalizeHexColor
} from '../category-styles';
import type { CategoryFieldError, CategoryStyle, CategoryValues } from '../types';
import { CategoryBadge, CategoryIcon } from './category-badge';

const DEFAULT_PICKER_HEX = '#18734f';

export function CategoryStylePicker({
  values,
  disabled,
  fieldError,
  onChange
}: {
  values: CategoryValues;
  disabled: boolean;
  fieldError?: CategoryFieldError;
  onChange: (next: CategoryValues) => void;
}) {
  const [previewMode, setPreviewMode] = useState<'light' | 'dark'>('light');
  const [iconOpen, setIconOpen] = useState(false);
  const [iconQuery, setIconQuery] = useState('');
  const [colorOpen, setColorOpen] = useState(false);
  const [pickerColor, setPickerColor] = useState(() => parseColor(DEFAULT_PICKER_HEX).toFormat('hsb'));

  const previewName = values.name.trim() || 'Tên danh mục';
  const currentStyle = normalizeCategoryStyle(values.style);
  const currentColor = normalizeHexColor(values.color);
  const currentIconEntry = getCategoryIconEntry(values.icon);
  const matchedPreset = findMatchingPreset(values);
  const hasCustomVisual = Boolean(values.icon || currentColor || (values.style && values.style !== 'soft'));
  const filteredIcons = searchCategoryIcons(iconQuery);
  const isCustomHex =
    Boolean(currentColor) && !CATEGORY_COLOR_SWATCHES.some((swatch) => swatch.hex === currentColor);
  const chipAccentVars = categoryAccentCssVars(currentColor);

  const handleColorPopoverOpen = (nextOpen: boolean) => {
    if (nextOpen) {
      setPickerColor(parseColor(currentColor ?? DEFAULT_PICKER_HEX).toFormat('hsb'));
    }
    setColorOpen(nextOpen);
  };

  const resetVisuals = () => {
    onChange({ ...values, icon: null, color: null, style: null });
  };

  return (
    <div className='category-style-picker'>
      <div className='category-preview-box' data-preview-mode={previewMode}>
        <div className='category-preview-header'>
          <span className='category-preview-title'>Xem trước hiển thị</span>
          <div className='category-preview-controls'>
            {hasCustomVisual && (
              <Button
                type='button'
                variant='ghost'
                size='xs'
                className='category-reset-btn'
                disabled={disabled}
                onClick={resetVisuals}
              >
                <IconRotateClockwise aria-hidden='true' />
                <span>Mặc định</span>
              </Button>
            )}
            <div className='category-preview-mode-toggle' role='group' aria-label='Nền xem trước'>
              <button
                type='button'
                aria-pressed={previewMode === 'light'}
                aria-label='Xem trước nền sáng'
                onClick={() => setPreviewMode('light')}
              >
                <IconSun aria-hidden='true' />
                <span>Sáng</span>
              </button>
              <button
                type='button'
                aria-pressed={previewMode === 'dark'}
                aria-label='Xem trước nền tối'
                onClick={() => setPreviewMode('dark')}
              >
                <IconMoon aria-hidden='true' />
                <span>Tối</span>
              </button>
            </div>
          </div>
        </div>
        <div className='category-preview-stage'>
          <CategoryBadge
            category={{
              name: previewName,
              isActive: values.isActive,
              icon: values.icon,
              color: currentColor,
              style: currentStyle
            }}
            size='md'
            inactiveSuffix=' · Ngừng'
          />
          <span
            className='category-preview-insight-chip'
            data-cat-accent={chipAccentVars && values.isActive ? 'true' : undefined}
            data-muted={!values.isActive ? 'true' : undefined}
            style={{ ...(values.isActive ? chipAccentVars : undefined), '--share': '42%' } as CSSProperties}
          >
            <CategoryIcon icon={values.icon} />
            <span>{previewName}</span>
            <b>12</b>
          </span>
        </div>
      </div>

      <div className='category-picker-section'>
        <div className='category-picker-head'>
          <span className='category-picker-label'>Mẫu dựng sẵn</span>
          <span className='category-picker-hint'>Áp dụng nhanh trong 1 lần bấm</span>
        </div>
        <div className='category-preset-grid' role='group' aria-label='Mẫu phong cách dựng sẵn'>
          {CATEGORY_PRESETS.map((preset) => {
            const active = matchedPreset?.id === preset.id;
            return (
              <button
                key={preset.id}
                type='button'
                className='category-preset-btn'
                data-active={active || undefined}
                aria-pressed={active}
                disabled={disabled}
                onClick={() =>
                  onChange({
                    ...values,
                    icon: preset.icon,
                    color: preset.color,
                    style: preset.style
                  })
                }
              >
                <CategoryBadge
                  category={{
                    name: preset.label,
                    isActive: true,
                    icon: preset.icon,
                    color: preset.color,
                    style: preset.style
                  }}
                />
              </button>
            );
          })}
        </div>
      </div>

      <div className='category-picker-row'>
        <div className='category-picker-section category-picker-icon-col'>
          <span className='category-picker-label'>Biểu tượng</span>
          <Popover
            open={iconOpen}
            onOpenChange={(nextOpen) => {
              setIconOpen(nextOpen);
              if (!nextOpen) setIconQuery('');
            }}
          >
            <PopoverTrigger asChild>
              <Button
                type='button'
                variant='outline'
                className='category-icon-trigger'
                disabled={disabled}
                aria-label='Chọn biểu tượng danh mục'
              >
                <span className='category-icon-trigger-value'>
                  <CategoryIcon icon={values.icon} />
                  <span>{currentIconEntry?.label ?? 'Mặc định (Nhãn)'}</span>
                </span>
                <IconChevronDown className='category-trigger-caret' aria-hidden='true' />
              </Button>
            </PopoverTrigger>
            <PopoverContent className='category-icon-popover' align='start' sideOffset={6}>
              <div className='category-icon-search'>
                <IconSearch aria-hidden='true' />
                <Input
                  type='search'
                  value={iconQuery}
                  onChange={(event) => setIconQuery(event.target.value)}
                  placeholder='Tìm biểu tượng…'
                  aria-label='Tìm biểu tượng'
                />
              </div>
              <div
                className='category-icon-scroll'
                onWheel={(event) => event.stopPropagation()}
                onTouchMove={(event) => event.stopPropagation()}
              >
                {!iconQuery.trim() && (
                  <button
                    type='button'
                    className='category-icon-default-btn'
                    data-active={!values.icon || undefined}
                    onClick={() => {
                      onChange({ ...values, icon: null });
                      setIconOpen(false);
                    }}
                  >
                    <CategoryIcon icon={null} />
                    <span>Mặc định (Nhãn)</span>
                    {!values.icon && <IconCheck aria-hidden='true' />}
                  </button>
                )}
                {filteredIcons.length === 0 ? (
                  <p className='category-icon-empty'>Không tìm thấy biểu tượng phù hợp.</p>
                ) : iconQuery.trim() ? (
                  <div className='category-icon-grid'>
                    {filteredIcons.map((entry) => {
                      const Icon = entry.icon;
                      const selected = values.icon === entry.key;
                      return (
                        <button
                          key={entry.key}
                          type='button'
                          className='category-icon-cell'
                          data-selected={selected || undefined}
                          title={entry.label}
                          aria-label={entry.label}
                          aria-pressed={selected}
                          onClick={() => {
                            onChange({ ...values, icon: entry.key });
                            setIconOpen(false);
                          }}
                        >
                          <Icon aria-hidden='true' />
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  CATEGORY_ICON_GROUPS.map((group) => {
                    const groupItems = filteredIcons.filter((item) => item.group === group.id);
                    if (groupItems.length === 0) return null;
                    return (
                      <div key={group.id} className='category-icon-group'>
                        <p>{group.label}</p>
                        <div className='category-icon-grid'>
                          {groupItems.map((entry) => {
                            const Icon = entry.icon;
                            const selected = values.icon === entry.key;
                            return (
                              <button
                                key={entry.key}
                                type='button'
                                className='category-icon-cell'
                                data-selected={selected || undefined}
                                title={entry.label}
                                aria-label={entry.label}
                                aria-pressed={selected}
                                onClick={() => {
                                  onChange({ ...values, icon: entry.key });
                                  setIconOpen(false);
                                }}
                              >
                                <Icon aria-hidden='true' />
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </PopoverContent>
          </Popover>
          {fieldError?.field === 'icon' && <p className='inline-error'>{fieldError.message}</p>}
        </div>

        <div className='category-picker-section category-picker-color-col'>
          <div className='category-picker-head'>
            <span className='category-picker-label'>Màu sắc</span>
            {currentColor && <span className='category-color-code'>{currentColor}</span>}
          </div>
          <div className='category-swatch-row' role='group' aria-label='Bảng màu danh mục'>
            <button
              type='button'
              className='category-swatch-btn category-swatch-none'
              data-selected={!currentColor || undefined}
              aria-label='Màu mặc định'
              aria-pressed={!currentColor}
              title='Mặc định hệ thống'
              disabled={disabled}
              onClick={() => onChange({ ...values, color: null })}
            >
              {!currentColor && <IconCheck aria-hidden='true' />}
            </button>
            {CATEGORY_COLOR_SWATCHES.map((swatch) => {
              const selected = currentColor === swatch.hex;
              return (
                <button
                  key={swatch.hex}
                  type='button'
                  className='category-swatch-btn'
                  style={{ '--swatch': swatch.hex } as CSSProperties}
                  data-selected={selected || undefined}
                  aria-label={swatch.label}
                  aria-pressed={selected}
                  title={swatch.label}
                  disabled={disabled}
                  onClick={() => onChange({ ...values, color: swatch.hex })}
                >
                  {selected && <IconCheck aria-hidden='true' />}
                </button>
              );
            })}
            <Popover open={colorOpen} onOpenChange={handleColorPopoverOpen}>
              <PopoverTrigger asChild>
                <button
                  type='button'
                  className='category-swatch-btn category-swatch-custom'
                  style={isCustomHex && currentColor ? ({ '--swatch': currentColor } as CSSProperties) : undefined}
                  data-selected={isCustomHex || undefined}
                  aria-label='Chọn màu tùy chỉnh'
                  title='Tự chọn mã màu'
                  disabled={disabled}
                >
                  <IconColorPicker aria-hidden='true' />
                </button>
              </PopoverTrigger>
              <PopoverContent className='category-color-popover' align='end' sideOffset={6}>
                <ColorPickerRoot
                  value={pickerColor}
                  onChange={(nextColor) => {
                    setPickerColor(nextColor);
                    onChange({ ...values, color: nextColor.toString('hex').toLowerCase() });
                  }}
                >
                  <div className='category-color-picker-stack'>
                    <ColorArea colorSpace='hsb' xChannel='saturation' yChannel='brightness'>
                      <ColorArea.Thumb />
                    </ColorArea>
                    <ColorSlider colorSpace='hsb' channel='hue'>
                      <ColorSlider.Track>
                        <ColorSlider.Thumb />
                      </ColorSlider.Track>
                    </ColorSlider>
                    <ColorField aria-label='Mã màu hex'>
                      <ColorField.Group>
                        <ColorField.Prefix>
                          <ColorSwatch size='xs' />
                        </ColorField.Prefix>
                        <ColorField.Input />
                      </ColorField.Group>
                    </ColorField>
                  </div>
                </ColorPickerRoot>
              </PopoverContent>
            </Popover>
          </div>
          {fieldError?.field === 'color' && <p className='inline-error'>{fieldError.message}</p>}
        </div>
      </div>

      <div className='category-picker-section'>
        <span className='category-picker-label'>Kiểu hiển thị</span>
        <div className='category-style-grid' role='radiogroup' aria-label='Kiểu hiển thị danh mục'>
          {CATEGORY_STYLE_OPTIONS.map((option) => {
            const selected = currentStyle === option.value;
            return (
              <button
                key={option.value}
                type='button'
                role='radio'
                aria-checked={selected}
                className='category-style-card'
                data-selected={selected || undefined}
                disabled={disabled}
                onClick={() => onChange({ ...values, style: option.value as CategoryStyle })}
              >
                <CategoryBadge
                  category={{
                    name: option.label,
                    isActive: true,
                    icon: values.icon,
                    color: currentColor,
                    style: option.value
                  }}
                />
                <span className='category-style-desc'>{option.description}</span>
              </button>
            );
          })}
        </div>
        {fieldError?.field === 'style' && <p className='inline-error'>{fieldError.message}</p>}
      </div>
    </div>
  );
}
