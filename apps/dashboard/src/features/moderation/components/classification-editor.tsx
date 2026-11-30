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
export function ClassificationEditor({ model }: { model: ClassificationEditorModel }) {
  return (
    <section className='classification-editor' aria-label='Chỉnh danh mục confession'>
      <h3>Danh mục</h3>
      <p className='classification-info'>
        Chỉnh thủ công để lưu lựa chọn của bạn. Kết quả AI đang chạy sẽ không ghi đè.
      </p>
      {model.loading ? (
        <p role='status'>Đang tải danh mục…</p>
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
      <Button
        variant='outline'
        onClick={model.save}
        disabled={!model.changed || model.saving || model.loading || Boolean(model.loadError)}
      >
        {model.saving ? 'Đang lưu…' : 'Lưu danh mục'}
      </Button>
      <Button variant='ghost' onClick={model.askRetry} disabled={!model.canRetry || model.saving}>
        Phân loại lại bằng AI
      </Button>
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
