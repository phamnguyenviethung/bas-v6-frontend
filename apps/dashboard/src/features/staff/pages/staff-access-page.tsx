import { Link } from '@tanstack/react-router';
import { Badge } from '@bas/ui/components/ui/badge';
import { Button } from '@bas/ui/components/ui/button';
import { Switch } from '@bas/ui/components/ui/switch';
import { Field, FieldDescription, FieldLabel } from '@bas/ui/components/field';
import { AuthBoundary } from '@/features/auth';
import type { DashboardSession } from '@/shared/types';
import { DashboardLayout } from '@/shared/layouts/dashboard-layout';
import { QueryError } from '@/shared/components/query-feedback';
import { InlineConfirm } from '@/shared/components/inline-confirm';
import { useStaffAccess } from '../hooks/use-staff-access';
import { RolePicker } from '../components/role-picker';
import { StaffSubnav } from '../components/staff-subnav';

function Workspace({ session, userId }: { session: DashboardSession; userId: string }) {
  const model = useStaffAccess(session.user.id, userId);
  const labels = Object.fromEntries(model.catalogue.map((permission) => [permission.code, permission.name]));
  return (
    <DashboardLayout session={session} section='staff'>
      <StaffSubnav userId={userId} active='access' />
      <div className='page-heading'>
        <div>
          <h1>Phân quyền{model.user ? ` · ${model.user.name}` : ''}</h1>
          <p>Gán vai trò và Super Admin. Cấu hình quyền của từng vai trò nằm ở trang Vai trò & quyền.</p>
        </div>
        <Button variant='outline' asChild>
          <Link to='/roles'>Vai trò & quyền</Link>
        </Button>
      </div>
      {model.error ? (
        <QueryError message={model.error} onRetry={model.retry} />
      ) : model.loading || !model.user ? (
        <p role='status'>Đang tải nhân sự…</p>
      ) : (
        <div className='staff-page-form'>
          {model.notice && (
            <p className='page-notice' role='status'>
              {model.notice}
            </p>
          )}
          <section className='staff-section' aria-labelledby='effective-title'>
            <h2 id='effective-title'>Quyền hiệu lực</h2>
            <div className='staff-role-badges'>
              {model.user.isSuperAdmin && <Badge>Super Admin · toàn quyền</Badge>}
              {!model.user.isSuperAdmin &&
                model.user.permissions.map((code) => (
                  <Badge key={code} variant='secondary'>
                    {labels[code] ?? code}
                  </Badge>
                ))}
              {!model.user.isSuperAdmin && !model.user.permissions.length && (
                <span className='table-muted'>Chưa có quyền nào. Chỉ dùng được hồ sơ cá nhân.</span>
              )}
            </div>
          </section>
          <section className='staff-section' aria-labelledby='super-admin-title'>
            <h2 id='super-admin-title'>Super Admin</h2>
            <Field orientation='horizontal' data-disabled={model.own || model.pending} className='staff-switch-row'>
              <Switch
                id='staff-super-admin'
                checked={model.superAdmin}
                disabled={model.own || model.pending}
                onCheckedChange={model.setSuperAdmin}
              />
              <div>
                <FieldLabel htmlFor='staff-super-admin'>Toàn quyền hệ thống</FieldLabel>
                <FieldDescription>
                  {model.own
                    ? 'Bạn không thể tự gỡ quyền Super Admin.'
                    : 'Vượt qua mọi kiểm tra vai trò và quyền; quản lý nhân sự, vai trò, danh mục và giao diện.'}
                </FieldDescription>
              </div>
            </Field>
            {model.flagChanged && !model.confirmFlag && (
              <Button type='button' onClick={model.askFlag} disabled={model.pending}>
                {model.superAdmin ? 'Cấp quyền Super Admin' : 'Gỡ quyền Super Admin'}
              </Button>
            )}
            {model.confirmFlag && (
              <InlineConfirm
                title={model.superAdmin ? 'Cấp quyền Super Admin?' : 'Gỡ quyền Super Admin?'}
                description={
                  model.superAdmin
                    ? `${model.user.name} sẽ có toàn quyền hệ thống, gồm quản lý nhân sự và cấp quyền.`
                    : `${model.user.name} sẽ chỉ còn quyền từ các vai trò được gán. Có hiệu lực ngay.`
                }
                confirmLabel='Xác nhận thay đổi'
                pendingLabel='Đang lưu…'
                pending={model.pending}
                error={model.flagError}
                onConfirm={model.saveFlag}
                onCancel={model.cancelFlag}
              />
            )}
          </section>
          <section className='staff-section' aria-labelledby='roles-title'>
            <h2 id='roles-title'>Vai trò</h2>
            <p className='staff-hint'>Quyền của nhân sự là tổng quyền từ các vai trò được gán.</p>
            {model.rolesError ? (
              <QueryError message={model.rolesError} onRetry={model.retryRoles} />
            ) : (
              <RolePicker
                roles={model.roles}
                labels={labels}
                value={model.draftRoles}
                onChange={model.setDraftRoles}
                disabled={model.own || model.pending || model.rolesLoading}
              />
            )}
            {model.own && <p className='staff-hint'>Bạn không thể tự thay đổi vai trò của mình.</p>}
            {model.saveRolesError && (
              <p className='inline-error' role='alert'>
                {model.saveRolesError}
              </p>
            )}
            <div className='sticky-actions'>
              <Button
                type='button'
                onClick={model.saveRoles}
                disabled={model.own || model.pending || !model.rolesChanged || Boolean(model.rolesError)}
              >
                {model.pending ? 'Đang lưu…' : 'Lưu vai trò'}
              </Button>
            </div>
          </section>
        </div>
      )}
    </DashboardLayout>
  );
}

export function StaffAccessPage({ userId }: { userId: string }) {
  return <AuthBoundary section='staff'>{(session) => <Workspace session={session} userId={userId} />}</AuthBoundary>;
}
