import { Link } from '@tanstack/react-router';
import { IconPencil, IconShieldLock } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { Badge } from '@bas/ui/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@bas/ui/components/ui/table';
import { Skeleton } from '@bas/ui/components/ui/skeleton';
import { EmptyRows } from '@/shared/components/query-feedback';
import type { StaffUser } from '../types';

function RoleBadges({ user }: { user: StaffUser }) {
  return (
    <div className='staff-role-badges'>
      {user.isSuperAdmin && <Badge>Super Admin</Badge>}
      {user.roles.map((role) => (
        <Badge key={role.id} variant='outline'>
          {role.name}
        </Badge>
      ))}
      {!user.isSuperAdmin && !user.roles.length && <span className='table-muted'>Chưa gán vai trò</span>}
    </div>
  );
}

function Person({ user }: { user: StaffUser }) {
  return (
    <Link to='/staff/$userId' params={{ userId: user.id }} className='staff-row-person'>
      <span className='user-avatar'>{user.name.charAt(0).toUpperCase()}</span>
      <span>
        <strong>{user.name}</strong>
        <small>{user.email}</small>
        {!user.profile.onboardingCompleted && <small>Chưa hoàn thiện hồ sơ</small>}
        {user.profile.nickname && <small>Nickname: {user.profile.nickname}</small>}
      </span>
    </Link>
  );
}

function AccessBadge({ user }: { user: StaffUser }) {
  return (
    <Badge variant={user.profile.isActive ? 'secondary' : 'destructive'}>
      {user.profile.isActive ? 'Được phép' : 'Đã khóa'}
    </Badge>
  );
}

export function StaffTable({ items, loading }: { items: StaffUser[]; loading: boolean }) {
  return (
    <>
      <div className='staff-desktop-list'>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nhân sự</TableHead>
              <TableHead>Generation</TableHead>
              <TableHead>Vai trò</TableHead>
              <TableHead>Làm việc</TableHead>
              <TableHead>Truy cập</TableHead>
              <TableHead className='action-column'>
                <span className='sr-only'>Thao tác</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading
              ? Array.from({ length: 4 }, (_, i) => (
                  <TableRow key={i}>
                    {Array.from({ length: 6 }, (_, j) => (
                      <TableCell key={j}>
                        <Skeleton className='h-4 w-full' />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              : items.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <Person user={user} />
                    </TableCell>
                    <TableCell>{user.profile.generation == null ? '—' : `Gen ${user.profile.generation}`}</TableCell>
                    <TableCell>
                      <RoleBadges user={user} />
                    </TableCell>
                    <TableCell>
                      {user.profile.workingStatus === 'active' ? 'Đang hoạt động' : 'Ngừng hoạt động'}
                    </TableCell>
                    <TableCell>
                      <AccessBadge user={user} />
                    </TableCell>
                    <TableCell>
                      <div className='staff-role-actions'>
                        <Button variant='ghost' size='icon' asChild>
                          <Link to='/staff/$userId' params={{ userId: user.id }} aria-label={`Sửa hồ sơ ${user.name}`}>
                            <IconPencil aria-hidden='true' />
                          </Link>
                        </Button>
                        <Button variant='ghost' size='icon' asChild>
                          <Link
                            to='/staff/$userId/access'
                            params={{ userId: user.id }}
                            aria-label={`Phân quyền ${user.name}`}
                          >
                            <IconShieldLock aria-hidden='true' />
                          </Link>
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
          </TableBody>
        </Table>
      </div>
      <ul className='staff-card-list' aria-label='Danh sách nhân sự'>
        {loading
          ? Array.from({ length: 3 }, (_, i) => (
              <li key={i} className='staff-card'>
                <Skeleton className='h-16 w-full' />
              </li>
            ))
          : items.map((user) => (
              <li key={user.id} className='staff-card'>
                <Person user={user} />
                <RoleBadges user={user} />
                <div className='staff-card-meta'>
                  <AccessBadge user={user} />
                  <span>{user.profile.workingStatus === 'active' ? 'Đang hoạt động' : 'Ngừng hoạt động'}</span>
                  {user.profile.generation != null && <span>Gen {user.profile.generation}</span>}
                </div>
                <div className='staff-card-actions'>
                  <Button variant='outline' asChild>
                    <Link to='/staff/$userId' params={{ userId: user.id }}>
                      <IconPencil data-icon='inline-start' aria-hidden='true' />
                      Hồ sơ
                    </Link>
                  </Button>
                  <Button variant='outline' asChild>
                    <Link to='/staff/$userId/access' params={{ userId: user.id }}>
                      <IconShieldLock data-icon='inline-start' aria-hidden='true' />
                      Phân quyền
                    </Link>
                  </Button>
                </div>
              </li>
            ))}
      </ul>
      {!loading && !items.length && <EmptyRows label='Không tìm thấy nhân sự nào' />}
    </>
  );
}
