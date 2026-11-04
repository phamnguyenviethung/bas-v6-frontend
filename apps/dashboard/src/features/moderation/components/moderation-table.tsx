import { IconArrowUpRight, IconPhoto } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@bas/ui/components/ui/table';
import { Skeleton } from '@bas/ui/components/ui/skeleton';
import { EmptyRows } from '@/shared/components/query-feedback';
import { formatDateTime } from '@bas/utils';
import type { ModerationItemView } from '../types';
import { StatusBadge } from './status-badge';
export function ModerationTable({
  items,
  loading,
  onOpen
}: {
  items: ModerationItemView[];
  loading: boolean;
  onOpen: (id: string) => void;
}) {
  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className='confession-content-column'>Nội dung</TableHead>
            <TableHead>Trạng thái</TableHead>
            <TableHead>Đính kèm</TableHead>
            <TableHead>Ngày gửi</TableHead>
            <TableHead className='action-column'>
              <span className='sr-only'>Thao tác</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading
            ? Array.from({ length: 5 }, (_, i) => (
                <TableRow key={i}>
                  {Array.from({ length: 5 }, (_, j) => (
                    <TableCell key={j}>
                      <Skeleton className='h-4 w-full' />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            : items.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <button className='confession-row-title' onClick={() => onOpen(item.id)}>
                      <span>{item.content}</span>
                      <small>#{item.id.slice(0, 8)}</small>
                    </button>
                  </TableCell>
                  <TableCell>
                    <div className='status-application'>
                      <StatusBadge status={item.status} />
                      <small>{item.appliedTimestamp}</small>
                      <small>Bởi {item.actorLabel}</small>
                    </div>
                  </TableCell>
                  <TableCell>
                    {item.mediaCount ? (
                      <span className='table-media-count'>
                        <IconPhoto aria-hidden='true' />
                        {item.mediaCount} tệp
                      </span>
                    ) : (
                      <span className='table-muted'>Không có</span>
                    )}
                  </TableCell>
                  <TableCell className='table-date'>{formatDateTime(item.createdAt)}</TableCell>
                  <TableCell>
                    <Button
                      variant='ghost'
                      size='icon'
                      className='row-action'
                      onClick={() => onOpen(item.id)}
                      aria-label={`Xem confession ${item.id.slice(0, 8)}`}
                    >
                      <IconArrowUpRight aria-hidden='true' />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
        </TableBody>
      </Table>
      {!loading && items.length === 0 && <EmptyRows label='Không tìm thấy confession nào' />}
    </>
  );
}
