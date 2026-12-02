import { IconSparkles } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { Checkbox } from '@bas/ui/components/ui/checkbox';
import { Field, FieldGroup, FieldLabel } from '@bas/ui/components/field';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '@bas/ui/components/ui/dialog';
import { QueryError } from '@/shared/components/query-feedback';
import type { ClassificationEditorModel } from '../types';

export function ClassificationEditor({
  model,
  showHeading = true
}: {
  model: ClassificationEditorModel;
  showHeading?: boolean;
}) {
  return (
    <section className='classification-editor' aria-label='Chỉnh danh mục confession'>
      {showHeading && <h3 className='classification-editor-heading'>Danh mục</h3>}
      <p className='classification-info'>
        Chọn thủ công để lưu ngay; kết quả AI đang chạy sẽ không ghi đè lựa chọn của bạn.
      </p>
      {model.loading ? (
        <p className='classification-info' role='status'>
          Đang tải danh mục…
        </p>
      ) : model.loadError ? (
        <QueryError message={model.loadError} onRetry={model.reload} />
      ) : (
        <FieldGroup className='classification-options' role='group' aria-label='Chọn các danh mục'>
          {model.options.length === 0 ? (
            <p className='classification-info'>Chưa có danh mục active. Admin có thể thêm ở “Danh mục CFS”.</p>
          ) : (
            model.options.map((category) => (
              <Field orientation='horizontal' key={category.id} className='classification-option'>
                <Checkbox
                  id={`cfs-category-${category.id}`}
                  checked={model.selected.includes(category.id)}
                  disabled={model.saving}
                  onCheckedChange={(checked) => model.toggle(category.id, checked === true)}
                />
                <FieldLabel htmlFor={`cfs-category-${category.id}`}>
                  {category.name}
                  {category.isActive ? '' : ' (ngừng hoạt động)'}
                </FieldLabel>
              </Field>
            ))
          )}
        </FieldGroup>
      )}
      {model.error && (
        <p className='inline-error' role='alert'>
          {model.error}
        </p>
      )}
      {model.notice && (
        <p className='inline-success' role='status'>
          {model.notice}
        </p>
      )}
      <div className='classification-editor-actions'>
        <Button
          type='button'
          variant='outline'
          size='sm'
          onClick={model.save}
          disabled={!model.changed || model.saving || model.loading || Boolean(model.loadError)}
        >
          {model.saving ? 'Đang lưu…' : 'Lưu danh mục'}
        </Button>
        <Button
          type='button'
          variant='ghost'
          size='sm'
          onClick={model.askRetry}
          disabled={!model.canRetry || model.saving}
        >
          <IconSparkles data-icon='inline-start' aria-hidden='true' />
          Phân loại lại AI
        </Button>
      </div>
      <Dialog
        open={model.confirmRetry}
        onOpenChange={(open) => {
          if (!open) model.cancelRetry();
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Phân loại lại bằng AI?</DialogTitle>
            <DialogDescription>
              Kết quả mới sẽ thay thế danh mục hiện tại khi xử lý thành công. Thay đổi chưa lưu sẽ được bỏ qua.
            </DialogDescription>
          </DialogHeader>
          {model.error && (
            <p role='alert' className='inline-error'>
              {model.error}
            </p>
          )}
          <DialogFooter>
            <Button variant='outline' disabled={model.saving} onClick={model.cancelRetry}>
              Hủy
            </Button>
            <Button disabled={model.saving} onClick={model.retry}>
              {model.saving ? 'Đang gửi…' : 'Phân loại lại'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
