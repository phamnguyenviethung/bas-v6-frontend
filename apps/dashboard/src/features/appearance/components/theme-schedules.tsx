import { IconCalendarEvent, IconCalendarPlus, IconPencil, IconTrash } from '@tabler/icons-react';
import { Badge } from '@bas/ui/components/ui/badge';
import { Button } from '@bas/ui/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@bas/ui/components/ui/card';
import { Skeleton } from '@bas/ui/components/ui/skeleton';
import { Switch } from '@bas/ui/components/ui/switch';
import { Alert, AlertDescription } from '@bas/ui/components/ui/alert';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle
} from '@bas/ui/components/ui/alert-dialog';
import type { ThemeSchedulesModel } from '../types';
import { ScheduleEditor } from './schedule-editor';

export function ThemeSchedules({ model }: { model: ThemeSchedulesModel }) {
  return (
    <Card className='theme-schedules'>
      <CardHeader>
        <div className='theme-schedules-heading'>
          <div>
            <CardTitle>Lịch theme</CardTitle>
            <CardDescription>
              Một lịch áp dụng cho cả Confessions và Dashboard. Ngoài các khoảng này, mỗi app dùng theme mặc định riêng.
            </CardDescription>
          </div>
          <Button onClick={model.create}>
            <IconCalendarPlus aria-hidden='true' />
            Thêm lịch
          </Button>
        </div>
      </CardHeader>
      <CardContent className='theme-schedules-content'>
        {model.current && (
          <div className='theme-schedules-now' data-scheduled={model.current.scheduled} role='status'>
            <span className='theme-schedules-now-dot' aria-hidden='true' />
            <div>
              <strong>{model.current.title}</strong>
              <span>{model.current.detail}</span>
            </div>
          </div>
        )}
        {model.error ? (
          <Alert variant='destructive'>
            <AlertDescription role='alert'>
              {model.error}
              <Button variant='outline' onClick={model.retry}>
                Thử tải lại
              </Button>
            </AlertDescription>
          </Alert>
        ) : model.loading ? (
          <div className='theme-schedule-list'>
            <Skeleton className='h-[72px] w-full' />
            <Skeleton className='h-[72px] w-full' />
          </div>
        ) : model.items.length === 0 ? (
          <div className='theme-schedules-empty'>
            <IconCalendarEvent aria-hidden='true' />
            <p>{model.showEnded ? 'Chưa có lịch theme nào.' : 'Chưa có lịch nào đang chạy hoặc sắp tới.'}</p>
          </div>
        ) : (
          <ul className='theme-schedule-list'>
            {model.items.map((item) => (
              <li key={item.id} className='theme-schedule-row' data-status={item.status}>
                <span className='theme-schedule-date' data-theme={item.themeId} aria-hidden='true'>
                  <span>{item.month}</span>
                  <strong>{item.day}</strong>
                </span>
                <div className='theme-schedule-body'>
                  <div className='theme-schedule-title'>
                    <strong>{item.title}</strong>
                    <Badge variant={item.status === 'running' ? 'default' : 'outline'}>{item.statusLabel}</Badge>
                  </div>
                  <span className='theme-schedule-range'>{item.range}</span>
                  <span className='theme-schedule-meta'>
                    Theme {item.themeName} · {item.details}
                  </span>
                </div>
                <div className='theme-schedule-actions'>
                  {item.status !== 'ended' && (
                    <Button variant='outline' size='sm' onClick={() => model.edit(item.id)}>
                      <IconPencil aria-hidden='true' />
                      Sửa
                    </Button>
                  )}
                  <Button
                    variant='ghost'
                    size='sm'
                    className='theme-schedule-delete'
                    onClick={() => model.askDelete(item.id)}
                  >
                    <IconTrash aria-hidden='true' />
                    Xoá
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
        <div className='theme-schedules-toolbar'>
          <Switch id='schedules-ended' checked={model.showEnded} onCheckedChange={model.setShowEnded} />
          <label htmlFor='schedules-ended'>Hiện cả lịch đã kết thúc</label>
        </div>
      </CardContent>
      <ScheduleEditor model={model.editor} />
      <AlertDialog
        open={Boolean(model.pendingDelete)}
        onOpenChange={(open) => {
          if (!open) model.cancelDelete();
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Xoá lịch “{model.pendingDelete?.title}”?</AlertDialogTitle>
            <AlertDialogDescription>
              Nếu lịch đang chạy, Confessions và Dashboard sẽ quay về theme mặc định ngay sau khi xoá.
            </AlertDialogDescription>
          </AlertDialogHeader>
          {model.deleteError && (
            <p className='schedule-error' role='alert'>
              {model.deleteError}
            </p>
          )}
          <AlertDialogFooter>
            <AlertDialogCancel disabled={model.deleting}>Giữ lại</AlertDialogCancel>
            <AlertDialogAction
              variant='destructive'
              disabled={model.deleting}
              onClick={(event) => {
                event.preventDefault();
                model.confirmDelete();
              }}
            >
              {model.deleting ? 'Đang xoá…' : 'Xoá lịch'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
}
