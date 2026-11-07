import { Link } from '@tanstack/react-router';
import { IconPencil, IconPlus } from '@tabler/icons-react';
import { Badge } from '@bas/ui/components/ui/badge';
import { Button } from '@bas/ui/components/ui/button';
import { AuthBoundary } from '@/features/auth';
import type { DashboardSession } from '@/shared/types';
import { DashboardLayout } from '@/shared/layouts/dashboard-layout';
import { QueryError } from '@/shared/components/query-feedback';
import { Skeleton } from '@bas/ui/components/ui/skeleton';
import { useRoles } from '../hooks/use-roles';

function Workspace({ session }: { session: DashboardSession }) {
  const model = useRoles(session.user.id);
  return (
    <DashboardLayout session={session} section='roles'>
      <div className='page-heading'>
        <div>
          <h1>Vai trò & quyền</h1>
          <p>Mỗi vai trò gồm nhiều quyền. Nhân sự nhận tổng quyền từ các vai trò được gán.</p>
        </div>
        <Button asChild>
          <Link to='/roles/new'>
            <IconPlus data-icon='inline-start' aria-hidden='true' />
            Thêm vai trò
          </Link>
        </Button>
      </div>
      {model.error ? (
        <QueryError message={model.error} onRetry={model.retry} />
      ) : model.loading ? (
        <ul className='role-card-list' aria-label='Đang tải vai trò'>
          {Array.from({ length: 3 }, (_, i) => (
            <li key={i} className='role-card'>
              <Skeleton className='h-16 w-full' />
            </li>
          ))}
        </ul>
      ) : (
        <ul className='role-card-list' aria-label='Danh mục vai trò'>
          {model.roles.map((role) => (
            <li key={role.id} className='role-card'>
              <div className='role-card-head'>
                <div>
                  <strong>{role.name}</strong>
                  <code>{role.code}</code>
                </div>
                <Button variant='outline' size='sm' asChild>
                  <Link to='/roles/$roleId' params={{ roleId: role.id }}>
                    <IconPencil data-icon='inline-start' aria-hidden='true' />
                    Sửa
                  </Link>
                </Button>
              </div>
              {role.description && <p>{role.description}</p>}
              <div className='staff-role-badges'>
                {role.permissions.length ? (
                  role.permissions.map((code) => (
                    <Badge key={code} variant='secondary'>
                      {model.labels[code] ?? code}
                    </Badge>
                  ))
                ) : (
                  <span className='table-muted'>Chưa có quyền</span>
                )}
              </div>
            </li>
          ))}
          {!model.roles.length && <li className='role-card'>Chưa có vai trò nào.</li>}
        </ul>
      )}
    </DashboardLayout>
  );
}

export function RolesPage() {
  return <AuthBoundary section='roles'>{(session) => <Workspace session={session} />}</AuthBoundary>;
}
