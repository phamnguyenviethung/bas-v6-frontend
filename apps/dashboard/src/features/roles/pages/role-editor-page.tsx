import { Link } from '@tanstack/react-router';
import { IconArrowLeft, IconTrash } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { Checkbox } from '@bas/ui/components/ui/checkbox';
import { Input } from '@bas/ui/components/ui/input';
import { Textarea } from '@bas/ui/components/ui/textarea';
import { Field, FieldDescription, FieldGroup, FieldLabel } from '@bas/ui/components/field';
import { AuthBoundary } from '@/features/auth';
import type { DashboardSession } from '@/shared/types';
import { DashboardLayout } from '@/shared/layouts/dashboard-layout';
import { QueryError } from '@/shared/components/query-feedback';
import { InlineConfirm } from '@/shared/components/inline-confirm';
import { useRoleEditor } from '../hooks/use-role-editor';

function Workspace({ session, roleId }: { session: DashboardSession; roleId?: string }) {
  const model = useRoleEditor(session.user.id, roleId);
  const disabled = model.saving || model.deleting;
  return (
    <DashboardLayout session={session} section='roles'>
      <nav className='staff-subnav' aria-label='Vai trò'>
        <Link to='/roles' className='staff-back'>
          <IconArrowLeft aria-hidden='true' />
          Danh sách vai trò
        </Link>
      </nav>
      <div className='page-heading'>
        <div>
          <h1>{model.creating ? 'Thêm vai trò' : (model.role?.name ?? 'Vai trò')}</h1>
          <p>Mã vai trò cố định sau khi tạo. Vai trò có thể chưa được cấp quyền nào.</p>
        </div>
      </div>
      {model.loadError ? (
        <QueryError message={model.loadError} onRetry={model.retry} />
      ) : model.loading ? (
        <p role='status'>Đang tải vai trò…</p>
      ) : model.notFound ? (
        <p role='alert'>Không tìm thấy vai trò này.</p>
      ) : (
        <form
          className='staff-page-form'
          aria-label='Thông tin vai trò'
          onSubmit={(event) => {
            event.preventDefault();
            model.save();
          }}
        >
          <fieldset className='staff-section' disabled={disabled}>
            <legend>Thông tin</legend>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor='role-code'>Mã vai trò</FieldLabel>
                <Input
                  id='role-code'
                  required
                  pattern='[a-z][a-z0-9_-]{0,63}'
                  maxLength={64}
                  autoCapitalize='none'
                  disabled={!model.creating || disabled}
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
                  value={model.values.name}
                  onChange={(event) => model.update({ name: event.target.value })}
                />
              </Field>
              <Field className='staff-field-wide'>
                <FieldLabel htmlFor='role-description'>Mô tả</FieldLabel>
                <Textarea
                  id='role-description'
                  maxLength={1000}
                  value={model.values.description}
                  onChange={(event) => model.update({ description: event.target.value })}
                />
              </Field>
            </FieldGroup>
          </fieldset>
          <fieldset className='staff-section' disabled={disabled}>
            <legend>Quyền của vai trò</legend>
            <p className='staff-hint'>Quản lý CFS đã bao gồm quyền xem CFS.</p>
            <div className='permission-list'>
              {model.catalogue.map((permission) => {
                const implied = model.catalogue.some(
                  (p) => model.values.permissions.includes(p.code) && p.includes.includes(permission.code)
                );
                const checked = model.values.permissions.includes(permission.code);
                return (
                  <label key={permission.code} className='staff-role-option' data-checked={checked}>
                    <Checkbox
                      checked={checked}
                      disabled={implied || disabled}
                      onCheckedChange={(next) => model.togglePermission(permission.code, next === true)}
                    />
                    <span>
                      <strong>
                        {permission.name}
                        {implied ? ' (được bao hàm)' : ''}
                      </strong>
                      <small>{permission.description}</small>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
          {model.notice && (
            <p className='page-notice' role='status'>
              {model.notice}
            </p>
          )}
          {model.saveError && (
            <p className='inline-error' role='alert'>
              {model.saveError}
            </p>
          )}
          <div className='sticky-actions'>
            <Button type='submit' disabled={disabled}>
              {model.saving ? 'Đang lưu…' : model.creating ? 'Tạo vai trò' : 'Lưu vai trò'}
            </Button>
          </div>
          {!model.creating && model.role && (
            <section className='staff-danger-zone' aria-label='Xóa vai trò'>
              {model.confirmDelete ? (
                <InlineConfirm
                  title='Xóa vai trò?'
                  description={`Vai trò ${model.role.name} chỉ được xóa khi chưa gán cho nhân sự.`}
                  confirmLabel='Xóa vai trò'
                  pendingLabel='Đang xóa…'
                  destructive
                  pending={model.deleting}
                  error={model.deleteError}
                  onConfirm={model.deleteRole}
                  onCancel={model.cancelDelete}
                />
              ) : (
                <>
                  <div>
                    <h3>Xóa vai trò</h3>
                    <p>{model.system ? 'Vai trò hệ thống không thể xóa.' : 'Chỉ xóa được khi chưa gán cho ai.'}</p>
                  </div>
                  <Button
                    type='button'
                    variant='destructive'
                    disabled={model.system || disabled}
                    onClick={model.askDelete}
                  >
                    <IconTrash data-icon='inline-start' aria-hidden='true' />
                    Xóa vai trò
                  </Button>
                </>
              )}
            </section>
          )}
        </form>
      )}
    </DashboardLayout>
  );
}

export function RoleEditorPage({ roleId }: { roleId?: string }) {
  return <AuthBoundary section='roles'>{(session) => <Workspace session={session} roleId={roleId} />}</AuthBoundary>;
}
