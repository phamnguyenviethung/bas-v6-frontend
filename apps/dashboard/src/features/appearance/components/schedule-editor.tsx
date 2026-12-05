import { IconCheck, IconChristmasTree, IconLeaf, IconLoader2 } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { Input } from '@bas/ui/components/ui/input';
import { Switch } from '@bas/ui/components/ui/switch';
import { ToggleGroup, ToggleGroupItem } from '@bas/ui/components/ui/toggle-group';
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '@bas/ui/components/field';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@bas/ui/components/ui/dialog';
import type { AppearanceTarget, ScheduleEditorModel } from '../types';
import { DashboardPreview } from './dashboard-preview';

export function ScheduleEditor({ model, target }: { model: ScheduleEditorModel; target: AppearanceTarget }) {
  const id = (name: string) => `${target}-schedule-${name}`;
  const invalid = (field: 'startsAt' | 'endsAt' | 'label') => model.fieldError?.field === field || undefined;
  const app = target === 'dashboard' ? 'Dashboard' : 'Confessions';
  return (
    <Dialog
      open={model.open}
      onOpenChange={(open) => {
        if (!open) model.close();
      }}
    >
      <DialogContent
        className='schedule-editor max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-2xl'
        onInteractOutside={(event) => {
          if (model.saving) event.preventDefault();
        }}
      >
        <DialogHeader>
          <DialogTitle>{model.editing ? 'Sửa lịch theme' : 'Thêm lịch theme'}</DialogTitle>
          <DialogDescription>
            Theme này thay theme mặc định của {app} trong khoảng thời gian đã chọn (giờ Việt Nam).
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
                placeholder='Ví dụ: Giáng sinh 2026'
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
                  if (value === 'default' || value === 'xmas') model.chooseTheme(value);
                }}
                disabled={model.saving}
                className='schedule-themes'
                aria-label='Theme của lịch'
              >
                <ToggleGroupItem value='default' aria-label='Theme Mặc định'>
                  <IconLeaf aria-hidden='true' />
                  Mặc định
                  {model.values.themeId === 'default' && <IconCheck aria-hidden='true' />}
                </ToggleGroupItem>
                <ToggleGroupItem value='xmas' aria-label='Theme Xmas'>
                  <IconChristmasTree aria-hidden='true' />
                  Xmas
                  {model.values.themeId === 'xmas' && <IconCheck aria-hidden='true' />}
                </ToggleGroupItem>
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
                  disabled={model.saving || !model.values.decorEnabled || model.values.themeId !== 'xmas'}
                  onCheckedChange={model.setEffects}
                />
                <FieldLabel htmlFor={id('effects')}>Hiệu ứng</FieldLabel>
              </Field>
            </div>
            <Field>
              <FieldLabel>Xem trước</FieldLabel>
              <div
                ref={model.previewRef}
                style={model.previewStyle}
                className='appearance-preview-viewport schedule-preview'
              >
                <div className='appearance-preview-canvas'>
                  {model.previewUrl ? (
                    <iframe src={model.previewUrl} title={`Xem trước lịch theme ${app}`} loading='lazy' />
                  ) : (
                    <div className='appearance-preview-scaled' role='img' aria-label={`Xem trước lịch theme ${app}`}>
                      <DashboardPreview values={model.values} mode='light' mobile={false} />
                    </div>
                  )}
                </div>
              </div>
              <FieldDescription>Xem nhanh ở chế độ sáng trên máy tính.</FieldDescription>
            </Field>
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
