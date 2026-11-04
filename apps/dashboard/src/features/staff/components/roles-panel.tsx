import { IconPencil, IconPlus, IconTrash } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { Input } from '@bas/ui/components/ui/input';
import { Textarea } from '@bas/ui/components/ui/textarea';
import { Field, FieldDescription, FieldGroup, FieldLabel } from '@bas/ui/components/field';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@bas/ui/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle
} from '@bas/ui/components/ui/alert-dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@bas/ui/components/ui/table';
import { QueryError } from '@/shared/components/query-feedback';
import { useRoles } from '../hooks/use-roles';
export function RolesPanel({ userId }: { userId: string }) {
  const model = useRoles(userId);
  return (
    <>
      <div className='staff-tab-heading'>
        <p>Quản lý danh mục và mô tả vai trò.</p>
        <Button onClick={() => model.edit()}>
          <IconPlus data-icon='inline-start' aria-hidden='true' />
          Thêm vai trò
        </Button>
      </div>
      {model.notice && (
        <p className='page-notice' role='status'>
          {model.notice}
        </p>
      )}
      <section className='data-panel' aria-label='Danh mục vai trò'>
        {model.error ? (
          <QueryError message={model.error} onRetry={model.retry} />
        ) : model.loading ? (
          <p className='staff-panel-message' role='status'>
            Đang tải vai trò…
          </p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vai trò</TableHead>
                <TableHead>Mã</TableHead>
                <TableHead>Mô tả</TableHead>
                <TableHead>Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {model.roles.map((role) => (
                <TableRow key={role.id}>
                  <TableCell>{role.name}</TableCell>
                  <TableCell>
                    <code>{role.code}</code>
                  </TableCell>
                  <TableCell>{role.description || '—'}</TableCell>
                  <TableCell>
                    <div className='staff-role-actions'>
                      <Button
                        variant='ghost'
                        size='icon'
                        aria-label={`Sửa vai trò ${role.name}`}
                        onClick={() => model.edit(role)}
                      >
                        <IconPencil aria-hidden='true' />
                      </Button>
                      <Button
                        variant='ghost'
                        size='icon'
                        aria-label={`Xóa vai trò ${role.name}`}
                        disabled={['admin', 'staff'].includes(role.code)}
                        onClick={() => model.askDelete(role)}
                      >
                        <IconTrash aria-hidden='true' />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </section>
      <Dialog
        open={model.open}
        onOpenChange={(open) => {
          if (!open) model.close();
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{model.values.id ? 'Chỉnh sửa vai trò' : 'Thêm vai trò'}</DialogTitle>
            <DialogDescription>
              Mã vai trò được giữ cố định sau khi tạo. Vai trò tùy chỉnh chỉ có quyền khi được hệ thống hỗ trợ.
            </DialogDescription>
          </DialogHeader>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              model.save();
            }}
          >
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor='role-code'>Mã vai trò</FieldLabel>
                <Input
                  id='role-code'
                  required
                  pattern='[a-z][a-z0-9_-]{0,63}'
                  maxLength={64}
                  disabled={Boolean(model.values.id) || model.saving}
                  value={model.values.code}
                  onChange={(event) => model.update({ code: event.target.value })}
                />
                <FieldDescription>Ví dụ: moderator, content_team.</FieldDescription>
              </Field>
              <Field>
                <FieldLabel htmlFor='role-name'>Tên vai trò</FieldLabel>
                <Input
                  id='role-name'
                  required
                  maxLength={200}
                  disabled={model.saving}
                  value={model.values.name}
                  onChange={(event) => model.update({ name: event.target.value })}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor='role-description'>Mô tả</FieldLabel>
                <Textarea
                  id='role-description'
                  maxLength={1000}
                  disabled={model.saving}
                  value={model.values.description}
                  onChange={(event) => model.update({ description: event.target.value })}
                />
              </Field>
            </FieldGroup>
            {model.saveError && (
              <p className='inline-error' role='alert'>
                {model.saveError}
              </p>
            )}
            <div className='staff-form-actions'>
              <Button type='button' variant='outline' disabled={model.saving} onClick={model.close}>
                Hủy
              </Button>
              <Button type='submit' disabled={model.saving}>
                {model.saving ? 'Đang lưu…' : 'Lưu vai trò'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
      <AlertDialog
        open={Boolean(model.deleting)}
        onOpenChange={(open) => {
          if (!open) model.cancelDelete();
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Xóa vai trò?</AlertDialogTitle>
            <AlertDialogDescription>
              Vai trò {model.deleting?.name} chỉ được xóa khi chưa gán cho nhân sự.
            </AlertDialogDescription>
          </AlertDialogHeader>
          {model.deleteError && (
            <p role='alert' className='inline-error'>
              {model.deleteError}
            </p>
          )}
          <AlertDialogFooter>
            <AlertDialogCancel disabled={model.deletingPending}>Hủy</AlertDialogCancel>
            <Button variant='destructive' onClick={model.deleteRole} disabled={model.deletingPending}>
              {model.deletingPending ? 'Đang xóa…' : 'Xóa vai trò'}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
