import { Link } from '@tanstack/react-router';
import {
  IconAdjustmentsHorizontal,
  IconChevronLeft,
  IconChevronRight,
  IconMailPlus,
  IconPlus,
  IconRefresh,
  IconSearch
} from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { Input } from '@bas/ui/components/ui/input';
import { AuthBoundary } from '@/features/auth';
import type { DashboardSession } from '@/shared/types';
import { DashboardLayout } from '@/shared/layouts/dashboard-layout';
import { FilterSelect } from '@/shared/components/filter-select';
import { QueryError } from '@/shared/components/query-feedback';
import { useStaff } from '../hooks/use-staff';
import { StaffTable } from '../components/staff-table';

function Workspace({ session }: { session: DashboardSession }) {
  const model = useStaff(session.user.id);
  const filters = model.filters;
  return (
    <DashboardLayout session={session} section='staff'>
      <div className='page-heading'>
        <div>
          <h1>Nhân sự</h1>
          <p>Quản lý hồ sơ và tài khoản. Vai trò & quyền được quản lý ở mục riêng.</p>
        </div>
        <div className='staff-create-actions'>
          <Button variant='outline' asChild>
            <Link to='/staff/import'>
              <IconMailPlus aria-hidden='true' data-icon='inline-start' />
              Import email
            </Link>
          </Button>
          <Button asChild>
            <Link to='/staff/new'>
              <IconPlus data-icon='inline-start' aria-hidden='true' />
              Thêm nhân sự
            </Link>
          </Button>
        </div>
      </div>
      {model.rolesError && <QueryError message={model.rolesError} onRetry={model.retryRoles} />}
      <section className='data-panel' aria-label='Danh sách nhân sự'>
        <div className='panel-heading'>
          <h2>Tất cả nhân sự</h2>
          <span>{model.total} nhân sự</span>
        </div>
        <div className='table-toolbar staff-toolbar'>
          <div className='staff-search-row'>
            <div className='search-field'>
              <IconSearch aria-hidden='true' />
              <Input
                aria-label='Tìm nhân sự'
                placeholder={filters.field === 'email' ? 'Tìm theo email…' : 'Tìm theo họ tên…'}
                value={filters.search}
                onChange={(event) => model.setFilter({ search: event.target.value })}
              />
            </div>
            <Button
              variant='outline'
              className='staff-filter-toggle'
              aria-expanded={model.filtersOpen}
              aria-controls='staff-filters'
              onClick={model.toggleFilters}
            >
              <IconAdjustmentsHorizontal data-icon='inline-start' aria-hidden='true' />
              Bộ lọc{model.activeFilters ? ` (${model.activeFilters})` : ''}
            </Button>
            <Button
              variant='outline'
              size='icon'
              aria-label='Làm mới nhân sự'
              onClick={model.refresh}
              disabled={model.refreshing}
            >
              <IconRefresh className={model.refreshing ? 'spin' : undefined} aria-hidden='true' />
            </Button>
          </div>
          <div id='staff-filters' className='staff-filters' data-open={model.filtersOpen}>
            <FilterSelect
              label='Trường tìm kiếm'
              value={filters.field}
              onChange={(field) => model.setFilter({ field: field === 'email' ? 'email' : 'name' })}
              options={[
                { value: 'name', label: 'Theo họ tên' },
                { value: 'email', label: 'Theo email' }
              ]}
            />
            <FilterSelect
              label='Lọc vai trò'
              value={filters.roleId}
              onChange={(roleId) => model.setFilter({ roleId })}
              options={[
                { value: 'all', label: 'Tất cả vai trò' },
                ...model.roles.map((role) => ({ value: role.id, label: role.name }))
              ]}
            />
            <Input
              className='staff-generation-filter'
              aria-label='Lọc generation'
              type='number'
              inputMode='numeric'
              min={1}
              step={1}
              max={2147483647}
              placeholder='Generation'
              value={filters.generation}
              onChange={(event) => model.setFilter({ generation: event.target.value })}
            />
            <FilterSelect
              label='Lọc quyền truy cập'
              value={filters.isActive}
              onChange={(isActive) => model.setFilter({ isActive })}
              options={[
                { value: 'all', label: 'Mọi quyền truy cập' },
                { value: 'true', label: 'Được phép truy cập' },
                { value: 'false', label: 'Đã khóa truy cập' }
              ]}
            />
            <FilterSelect
              label='Lọc trạng thái làm việc'
              value={filters.workingStatus}
              onChange={(workingStatus) => model.setFilter({ workingStatus })}
              options={[
                { value: 'all', label: 'Mọi trạng thái làm việc' },
                { value: 'active', label: 'Đang hoạt động' },
                { value: 'inactive', label: 'Ngừng hoạt động' }
              ]}
            />
          </div>
        </div>
        {model.error ? (
          <QueryError message={model.error} onRetry={model.refresh} />
        ) : (
          <StaffTable items={model.items} loading={model.loading} />
        )}
        <div className='table-pagination'>
          <span>
            {model.total
              ? `${(filters.page - 1) * 20 + 1}–${Math.min(filters.page * 20, model.total)} / ${model.total}`
              : '0 nhân sự'}
          </span>
          <div>
            <Button variant='outline' onClick={model.previous} disabled={!model.hasPrevious || model.refreshing}>
              <IconChevronLeft data-icon='inline-start' aria-hidden='true' />
              Trước
            </Button>
            <Button variant='outline' onClick={model.next} disabled={!model.hasNext || model.refreshing}>
              Sau
              <IconChevronRight data-icon='inline-end' aria-hidden='true' />
            </Button>
          </div>
        </div>
      </section>
    </DashboardLayout>
  );
}
export function StaffPage() {
  return <AuthBoundary section='staff'>{(session) => <Workspace session={session} />}</AuthBoundary>;
}
