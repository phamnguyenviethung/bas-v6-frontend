import { IconPlus, IconPencil, IconTrash, IconRefresh } from '@tabler/icons-react';
import { AuthBoundary } from '@/features/auth';
import type { DashboardSession } from '@/shared/types';
import { DashboardLayout } from '@/shared/layouts/dashboard-layout';
import { FilterSelect } from '@/shared/components/filter-select';
import { QueryError } from '@/shared/components/query-feedback';
import { Button } from '@bas/ui/components/ui/button';
import { Input } from '@bas/ui/components/ui/input';
import { Badge } from '@bas/ui/components/ui/badge';
import { Switch } from '@bas/ui/components/ui/switch';
import { Skeleton } from '@bas/ui/components/ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@bas/ui/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '@bas/ui/components/ui/dialog';
import { useCategories } from '../hooks/use-categories';
import { CategoryBadge } from '../components/category-badge';
import { CategoryEditor } from '../components/category-editor';
function Workspace({ session }: { session: DashboardSession }) {
  const model = useCategories(session.user.id);
  return (
    <DashboardLayout session={session} section='categories'>
      <div className='page-heading'>
        <div>
          <h1>Danh mục CFS</h1>
          <p>AI chỉ chọn các danh mục đang hoạt động khi phân loại bài gửi mới.</p>
        </div>
        <Button onClick={() => model.edit()} disabled={model.saving}>
          <IconPlus data-icon='inline-start' aria-hidden='true' />
          Thêm danh mục
        </Button>
      </div>
      {model.notice && (
        <p className='page-notice' role='status'>
          {model.notice}
        </p>
      )}
      {model.actionError && !model.deleting && (
        <p className='inline-error' role='alert'>
          {model.actionError}
        </p>
      )}
      <section className='data-panel' aria-label='Danh mục confession'>
        <div className='panel-heading'>
          <h2>Danh mục phân loại</h2>
          <span>{model.items.length} danh mục</span>
        </div>
        <div className='table-toolbar category-toolbar'>
          <Input
            aria-label='Tìm danh mục'
            placeholder='Tìm danh mục…'
            value={model.search}
            onChange={(event) => model.setSearch(event.target.value)}
          />
          <FilterSelect
            label='Trạng thái danh mục'
            value={model.active}
            onChange={model.setActive}
            options={[
              { value: 'all', label: 'Tất cả trạng thái' },
              { value: 'true', label: 'Đang hoạt động' },
              { value: 'false', label: 'Ngừng hoạt động' }
            ]}
          />
          <Button
            variant='outline'
            size='icon'
            aria-label='Làm mới danh mục'
            disabled={model.refreshing}
            onClick={model.refresh}
          >
            <IconRefresh aria-hidden='true' />
          </Button>
        </div>
        {model.error ? (
          <QueryError message={model.error} onRetry={model.refresh} />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Danh mục</TableHead>
                <TableHead>Hoạt động</TableHead>
                <TableHead>
                  <span className='sr-only'>Thao tác</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {model.loading ? (
                <TableRow>
                  <TableCell colSpan={3}>
                    <Skeleton className='h-24 w-full' />
                  </TableCell>
                </TableRow>
              ) : model.items.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={3}>
                    <p className='category-empty'>Chưa có danh mục phù hợp. Thêm danh mục để AI bắt đầu phân loại.</p>
                  </TableCell>
                </TableRow>
              ) : (
                model.items.map((category) => (
                  <TableRow key={category.id}>
                    <TableCell>
                      <CategoryBadge category={category} size='md' inactiveSuffix={false} />
                      <p className='category-description'>{category.description || 'Chưa có mô tả cho AI.'}</p>
                    </TableCell>
                    <TableCell>
                      <div className='category-state'>
                        <Switch
                          checked={category.isActive}
                          aria-label={`Hoạt động: ${category.name}`}
                          disabled={model.saving}
                          onCheckedChange={() => model.toggle(category)}
                        />
                        <Badge variant={category.isActive ? 'secondary' : 'outline'}>
                          {category.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className='category-actions'>
                        <Button
                          variant='ghost'
                          size='icon'
                          aria-label={`Sửa ${category.name}`}
                          disabled={model.saving}
                          onClick={() => model.edit(category)}
                        >
                          <IconPencil aria-hidden='true' />
                        </Button>
                        <Button
                          variant='ghost'
                          size='icon'
                          aria-label={`Xóa ${category.name}`}
                          disabled={model.saving}
                          onClick={() => model.askDelete(category)}
                        >
                          <IconTrash aria-hidden='true' />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        )}
      </section>
      <CategoryEditor model={model.editor} />
      <Dialog
        open={Boolean(model.deleting)}
        onOpenChange={(open) => {
          if (!open) model.cancelDelete();
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Xóa danh mục?</DialogTitle>
            <DialogDescription>
              Xóa “{model.deleting?.name}”. Danh mục đã gán cho bài viết cần ngừng hoạt động thay vì xóa.
            </DialogDescription>
          </DialogHeader>
          {model.actionError && (
            <p className='inline-error' role='alert'>
              {model.actionError}
            </p>
          )}
          <DialogFooter>
            <Button variant='outline' onClick={model.cancelDelete} disabled={model.saving}>
              Hủy
            </Button>
            <Button variant='destructive' onClick={model.confirmDelete} disabled={model.saving}>
              {model.saving ? 'Đang xóa…' : 'Xóa danh mục'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
export function CategoriesPage() {
  return <AuthBoundary section='categories'>{(session) => <Workspace session={session} />}</AuthBoundary>;
}
