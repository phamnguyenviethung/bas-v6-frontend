import { IconPencil } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { Badge } from '@bas/ui/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@bas/ui/components/ui/table';
import { Skeleton } from '@bas/ui/components/ui/skeleton';
import { EmptyRows } from '@/shared/components/query-feedback';
import type { StaffUser } from '../types';
export function StaffTable({
  items,
  loading,
  onOpen
}: {
  items: StaffUser[];
  loading: boolean;
  onOpen: (id: string) => void;
}) {
  return (
    <>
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
                    <button className='staff-row-person' onClick={() => onOpen(user.id)}>
                      <span className='user-avatar'>{user.name.charAt(0).toUpperCase()}</span>
                      <span>
                        <strong>{user.name}</strong>
                        <small>{user.email}</small>
                        {!user.profile.onboardingCompleted && <small>Chưa hoàn thiện hồ sơ</small>}
                        {user.profile.nickname && <small>Nickname: {user.profile.nickname}</small>}
                      </span>
                    </button>
                  </TableCell>
                  <TableCell>{user.profile.generation == null ? '—' : `Gen ${user.profile.generation}`}</TableCell>
                  <TableCell>
                    <div className='staff-role-badges'>
                      {user.isSuperAdmin && <Badge>Super Admin</Badge>}
                      {user.roles.length ? (
                        user.roles.map((role) => (
                          <Badge key={role.id} variant='outline'>
                            {role.name}
                          </Badge>
                        ))
                      ) : (
                        <span>Chưa gán</span>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    {user.profile.workingStatus === 'active' ? 'Đang hoạt động' : 'Ngừng hoạt động'}
                  </TableCell>
                  <TableCell>
                    <Badge variant={user.profile.isActive ? 'secondary' : 'destructive'}>
                      {user.profile.isActive ? 'Được phép' : 'Đã khóa'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button
                      variant='ghost'
                      size='icon'
                      aria-label={`Quản lý ${user.name}`}
                      onClick={() => onOpen(user.id)}
                    >
                      <IconPencil aria-hidden='true' />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
        </TableBody>
      </Table>
      {!loading && !items.length && <EmptyRows label='Không tìm thấy nhân sự nào' />}
    </>
  );
}
