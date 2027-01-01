import { Button } from '@bas/ui/components/ui/button';
import { Input } from '@bas/ui/components/ui/input';
import { Textarea } from '@bas/ui/components/ui/textarea';
import { Switch } from '@bas/ui/components/ui/switch';
import { Field, FieldGroup, FieldLabel, FieldDescription, FieldError } from '@bas/ui/components/field';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '@bas/ui/components/ui/dialog';
import type { CategoryEditorModel } from '../types';
import { CategoryStylePicker } from './category-style-picker';
export function CategoryEditor({ model }: { model: CategoryEditorModel }) {
  return (
    <Dialog
      open={model.open}
      onOpenChange={(open) => {
        if (!open) model.close();
      }}
    >
      <DialogContent
        className='category-editor-dialog'
        onInteractOutside={(event) => {
          if (model.saving) event.preventDefault();
        }}
      >
        <DialogHeader className='category-editor-header'>
          <DialogTitle>{model.editing ? 'Chỉnh sửa danh mục' : 'Thêm danh mục CFS'}</DialogTitle>
          <DialogDescription>Tùy chỉnh nhận diện trực quan và mô tả phạm vi để AI phân loại chính xác hơn.</DialogDescription>
        </DialogHeader>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            model.save();
          }}
          className='category-form'
        >
          <div className='category-form-scroll'>
            <FieldGroup>
              <Field data-invalid={model.fieldError?.field === 'name' || undefined}>
                <FieldLabel htmlFor='category-name'>Tên danh mục</FieldLabel>
                <Input
                  id='category-name'
                  aria-invalid={model.fieldError?.field === 'name' || undefined}
                  aria-describedby={model.fieldError?.field === 'name' ? 'category-name-error' : undefined}
                  value={model.values.name}
                  required
                  maxLength={200}
                  disabled={model.saving}
                  onChange={(event) => model.setValues({ ...model.values, name: event.target.value })}
                />
                {model.fieldError?.field === 'name' && (
                  <FieldError id='category-name-error'>{model.fieldError.message}</FieldError>
                )}
              </Field>
              <Field data-invalid={model.fieldError?.field === 'description' || undefined}>
                <FieldLabel htmlFor='category-description'>Mô tả cho AI</FieldLabel>
                <Textarea
                  id='category-description'
                  aria-invalid={model.fieldError?.field === 'description' || undefined}
                  value={model.values.description}
                  maxLength={2000}
                  rows={3}
                  disabled={model.saving}
                  onChange={(event) => model.setValues({ ...model.values, description: event.target.value })}
                />
                {model.fieldError?.field === 'description' && <FieldError>{model.fieldError.message}</FieldError>}
                <FieldDescription>
                  Nêu chủ đề, ví dụ phù hợp và trường hợp cần loại trừ. Có thể để trống.
                </FieldDescription>
              </Field>
              <Field orientation='horizontal'>
                <Switch
                  id='category-active'
                  checked={model.values.isActive}
                  disabled={model.saving}
                  onCheckedChange={(isActive) => model.setValues({ ...model.values, isActive })}
                />
                <FieldLabel htmlFor='category-active'>Cho phép AI sử dụng</FieldLabel>
              </Field>
            </FieldGroup>
            <CategoryStylePicker
              values={model.values}
              disabled={model.saving}
              fieldError={model.fieldError}
              onChange={model.setValues}
            />
            {model.error && (
              <p className='inline-error' role='alert'>
                {model.error}
              </p>
            )}
          </div>
          <DialogFooter className='category-editor-footer'>
            <Button type='button' variant='outline' disabled={model.saving} onClick={model.close}>
              Hủy
            </Button>
            <Button type='submit' disabled={model.saving}>
              {model.saving ? 'Đang lưu…' : 'Lưu danh mục'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
