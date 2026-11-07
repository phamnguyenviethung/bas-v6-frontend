import { IconTrash } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { AuthBoundary } from '@/features/auth';
import type { DashboardSession } from '@/shared/types';
import { DashboardLayout } from '@/shared/layouts/dashboard-layout';
import { QueryError } from '@/shared/components/query-feedback';
import { InlineConfirm } from '@/shared/components/inline-confirm';
import { useStaffEditor } from '../hooks/use-staff-editor';
import { StaffForm } from '../components/staff-form';
import { StaffSubnav } from '../components/staff-subnav';

function Workspace({ session, userId }: { session: DashboardSession; userId?: string }) {
  const model = useStaffEditor(session.user.id, userId);
  return (
    <DashboardLayout session={session} section='staff'>
      <StaffSubnav userId={userId} active='profile' />
      <div className='page-heading'>
        <div>
          <h1>{model.creating ? 'Thêm nhân sự' : (model.user?.name ?? 'Hồ sơ nhân sự')}</h1>
          <p>{model.creating ? 'Tạo tài khoản và hồ sơ nhân sự BAS.' : model.user?.email}</p>
        </div>
      </div>
      {model.error ? (
        <QueryError message={model.error} onRetry={model.retry} />
      ) : model.loading ? (
        <p role='status'>Đang tải nhân sự…</p>
      ) : (
        <form
          className='staff-page-form'
          aria-label='Thông tin nhân sự'
          onSubmit={(event) => {
            event.preventDefault();
            model.save();
          }}
        >
          <StaffForm
            creating={model.creating}
            own={model.own}
            values={model.values}
            errors={model.errors}
            update={model.update}
            disabled={model.saving || model.deleting}
          />
          {model.creating && <p className='staff-hint'>Sau khi tạo, bạn sẽ được chuyển sang bước phân quyền.</p>}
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
            <Button type='submit' disabled={model.saving || model.deleting}>
              {model.saving ? 'Đang lưu…' : model.creating ? 'Tạo nhân sự' : 'Lưu thông tin'}
            </Button>
          </div>
          {!model.creating && model.user && (
            <section className='staff-danger-zone' aria-label='Xóa nhân sự'>
              {model.confirmDelete ? (
                <InlineConfirm
                  title='Xóa tài khoản nhân sự?'
                  description={`Tài khoản và hồ sơ ${model.user.name} sẽ bị xóa vĩnh viễn. Thao tác này không thể hoàn tác.`}
                  confirmLabel='Xóa vĩnh viễn'
                  pendingLabel='Đang xóa…'
                  destructive
                  pending={model.deleting}
                  error={model.deleteError}
                  onConfirm={model.deleteAccount}
                  onCancel={model.cancelDelete}
                />
              ) : (
                <>
                  <div>
                    <h3>Xóa nhân sự</h3>
                    <p>Xóa vĩnh viễn tài khoản và hồ sơ.</p>
                  </div>
                  <Button
                    type='button'
                    variant='destructive'
                    disabled={model.own || model.saving}
                    onClick={model.askDelete}
                  >
                    <IconTrash data-icon='inline-start' aria-hidden='true' />
                    Xóa tài khoản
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

export function StaffEditorPage({ userId }: { userId?: string }) {
  return <AuthBoundary section='staff'>{(session) => <Workspace session={session} userId={userId} />}</AuthBoundary>;
}
