import { IconCheck, IconChristmasTree, IconFlower, IconLeaf, IconLoader2, IconSparkles } from '@tabler/icons-react';
import { isThemeId, type ThemeId } from '@/shared/theme/types';
import { Button } from '@bas/ui/components/ui/button';
import { Input } from '@bas/ui/components/ui/input';
import { Switch } from '@bas/ui/components/ui/switch';
import { ToggleGroup, ToggleGroupItem } from '@bas/ui/components/ui/toggle-group';
import { Field, FieldError, FieldGroup, FieldLabel } from '@bas/ui/components/field';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@bas/ui/components/ui/dialog';
import type { ScheduleEditorModel } from '../types';

const scheduleThemes: ReadonlyArray<{ id: ThemeId; name: string; ariaLabel: string; Icon: typeof IconLeaf }> = [
  { id: 'default', name: 'Mặc định', ariaLabel: 'Theme Mặc định', Icon: IconLeaf },
  { id: 'xmas', name: 'Xmas', ariaLabel: 'Theme Xmas', Icon: IconChristmasTree },
  { id: 'new-year', name: 'Tết Tây', ariaLabel: 'Theme Tết Tây', Icon: IconSparkles },
  { id: 'tet', name: 'Tết cổ truyền', ariaLabel: 'Theme Tết cổ truyền', Icon: IconFlower }
];

export function ScheduleEditor({ model }: { model: ScheduleEditorModel }) {
  const id = (name: string) => `schedule-${name}`;
  const invalid = (field: 'startsAt' | 'endsAt' | 'label') => model.fieldError?.field === field || undefined;
  return (
    <Dialog
      open={model.open}
      onOpenChange={(open) => {
        if (!open) model.close();
      }}
    >
      <DialogContent
        className='schedule-editor max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-lg'
        onInteractOutside={(event) => {
          if (model.saving) event.preventDefault();
        }}
      >
        <DialogHeader>
          <DialogTitle>{model.editing ? 'Sửa lịch theme' : 'Thêm lịch theme'}</DialogTitle>
          <DialogDescription>
            Áp dụng cho cả Confessions và Dashboard trong khoảng thời gian đã chọn (giờ Việt Nam).
          </DialogDescription>
        </DialogHeader>
        <form
          className='schedule-form'
          onSubmit={(event) => {
            event.preventDefault();
            model.save();
          }}
        >
          <FieldGroup>
            <Field data-invalid={invalid('label')}>
              <FieldLabel htmlFor={id('label')}>Tên lịch</FieldLabel>
              <Input
                id={id('label')}
                value={model.values.label}
                placeholder='Ví dụ: Tết Nguyên Đán 2027'
                maxLength={80}
                disabled={model.saving}
                aria-invalid={invalid('label')}
                onChange={(event) => model.setLabel(event.target.value)}
              />
              {invalid('label') && <FieldError>{model.fieldError?.message}</FieldError>}
            </Field>
            <div className='schedule-range'>
              <Field data-invalid={invalid('startsAt')}>
                <FieldLabel htmlFor={id('starts')}>Bắt đầu</FieldLabel>
                <Input
                  id={id('starts')}
                  type='datetime-local'
                  value={model.values.startsAt}
                  required
                  disabled={model.saving}
                  aria-invalid={invalid('startsAt')}
                  onChange={(event) => model.setRange({ startsAt: event.target.value })}
                />
                {invalid('startsAt') && <FieldError>{model.fieldError?.message}</FieldError>}
              </Field>
              <Field data-invalid={invalid('endsAt')}>
                <FieldLabel htmlFor={id('ends')}>Kết thúc</FieldLabel>
                <Input
                  id={id('ends')}
                  type='datetime-local'
                  value={model.values.endsAt}
                  required
                  disabled={model.saving}
                  aria-invalid={invalid('endsAt')}
                  onChange={(event) => model.setRange({ endsAt: event.target.value })}
                />
                {invalid('endsAt') && <FieldError>{model.fieldError?.message}</FieldError>}
              </Field>
            </div>
            <Field>
              <FieldLabel>Theme</FieldLabel>
              <ToggleGroup
                type='single'
                value={model.values.themeId}
                onValueChange={(value) => {
                  if (isThemeId(value)) model.chooseTheme(value);
                }}
                disabled={model.saving}
                className='schedule-themes'
                aria-label='Theme của lịch'
              >
                {scheduleThemes.map(({ id: themeId, name, ariaLabel, Icon }) => (
                  <ToggleGroupItem key={themeId} value={themeId} aria-label={ariaLabel}>
                    <Icon aria-hidden='true' />
                    {name}
                    {model.values.themeId === themeId && <IconCheck aria-hidden='true' />}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </Field>
            <div className='schedule-switches'>
              <Field orientation='horizontal'>
                <Switch
                  id={id('decor')}
                  checked={model.values.decorEnabled}
                  disabled={model.saving}
                  onCheckedChange={model.setDecor}
                />
                <FieldLabel htmlFor={id('decor')}>Trang trí</FieldLabel>
              </Field>
              <Field orientation='horizontal'>
                <Switch
                  id={id('effects')}
                  checked={model.values.effectsEnabled}
                  disabled={model.saving || !model.values.decorEnabled || model.values.themeId === 'default'}
                  onCheckedChange={model.setEffects}
                />
                <FieldLabel htmlFor={id('effects')}>Hiệu ứng</FieldLabel>
              </Field>
            </div>
          </FieldGroup>
          {model.error && (
            <p className='schedule-error' role='alert'>
              {model.error}
            </p>
          )}
          <DialogFooter>
            <Button type='button' variant='outline' disabled={model.saving} onClick={model.close}>
              Huỷ
            </Button>
            <Button type='submit' disabled={model.saving}>
              {model.saving && <IconLoader2 className='spin' aria-hidden='true' />}
              {model.editing ? 'Lưu thay đổi' : 'Thêm lịch'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
