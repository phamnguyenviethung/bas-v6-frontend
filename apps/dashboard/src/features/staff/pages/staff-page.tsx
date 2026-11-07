import { SuperAdminConfirmation } from '../components/super-admin-confirmation';
import {
  IconMailPlus,
  IconChevronLeft,
  IconChevronRight,
  IconPlus,
  IconRefresh,
  IconSearch
} from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { Input } from '@bas/ui/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@bas/ui/components/ui/tabs';
import { AuthBoundary } from '@/features/auth';
import type { DashboardSession } from '@/shared/types';
import { DashboardLayout } from '@/shared/layouts/dashboard-layout';
import { FilterSelect } from '@/shared/components/filter-select';
import { QueryError } from '@/shared/components/query-feedback';
import { useStaffImport } from '../hooks/use-staff-import';
import { StaffImportDialog } from '../components/staff-import-dialog';
import { useStaff } from '../hooks/use-staff';
import { StaffTable } from '../components/staff-table';
import { StaffDialog } from '../components/staff-dialog';
import { StaffConfirmation } from '../components/staff-confirmation';
import { RolesPanel } from '../components/roles-panel';
function Workspace({ session }: { session: DashboardSession }) {
  const model = useStaff(session.user.id);
  const importer = useStaffImport(session.user.id);
  const filters = model.filters;
  return (
    <DashboardLayout session={session} section='staff'>
      <div className='page-heading'>
        <div>
          <h1>Nhân sự</h1>
          <p>Quản lý hồ sơ, tài khoản và các vai trò trong BAS.</p>
        </div>
      </div>
      <Tabs defaultValue='people'>
        <TabsList aria-label='Quản lý nhân sự'>
          <TabsTrigger value='people'>Nhân sự</TabsTrigger>
          <TabsTrigger value='roles'>Vai trò</TabsTrigger>
        </TabsList>
        <TabsContent value='people'>
          <div className='staff-tab-heading'>
            <p>Hồ sơ và quyền truy cập của đội ngũ.</p>
            <div className='staff-create-actions'>
              <Button variant='outline' onClick={importer.show} disabled={model.saving}>
                <IconMailPlus aria-hidden='true' data-icon='inline-start' />
                Import email
              </Button>
              <Button
                onClick={() => model.open()}
                disabled={model.saving || model.rolesLoading || Boolean(model.rolesError)}
              >
                <IconPlus data-icon='inline-start' aria-hidden='true' />
                Thêm nhân sự
              </Button>
            </div>
          </div>
          {model.notice && (
            <p className='page-notice' role='status'>
              {model.notice}
            </p>
          )}
          {model.rolesError && <QueryError message={model.rolesError} onRetry={model.retryRoles} />}
          <section className='data-panel' aria-label='Danh sách nhân sự'>
            <div className='panel-heading'>
              <h2>Tất cả nhân sự</h2>
              <span>{model.total} nhân sự</span>
            </div>
            <div className='table-toolbar staff-toolbar'>
              <div className='search-field'>
                <IconSearch aria-hidden='true' />
                <Input
                  aria-label='Tìm nhân sự'
                  placeholder={filters.field === 'email' ? 'Tìm theo email…' : 'Tìm theo họ tên…'}
                  value={filters.search}
                  onChange={(event) => model.setFilter({ search: event.target.value })}
                />
              </div>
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
            {model.error ? (
              <QueryError message={model.error} onRetry={model.refresh} />
            ) : (
              <StaffTable items={model.items} loading={model.loading} onOpen={model.open} />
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
        </TabsContent>
        <TabsContent value='roles'>
          <RolesPanel userId={session.user.id} />
        </TabsContent>
      </Tabs>
      <StaffImportDialog model={importer} />
      <StaffDialog
        open={model.dialogOpen}
        close={model.close}
        creating={model.creating}
        currentUserId={session.user.id}
        user={model.detail}
        loading={model.detailLoading}
        error={model.detailError}
        retry={model.retryDetail}
        values={model.values}
        errors={model.errors}
        update={model.update}
        save={model.save}
        saving={model.saving}
        saveError={model.saveError}
        roles={model.roles}
        rolesLoading={model.rolesLoading}
        rolesError={model.rolesError}
        retryRoles={model.retryRoles}
        roleDraft={model.roleDraft}
        setRoleDraft={model.setRoleDraft}
        rolesChanged={model.rolesChanged}
        ask={model.ask}
      />
      <SuperAdminConfirmation
        open={Boolean(model.flagConfirmation)}
        granting={model.flagConfirmation?.values.isSuperAdmin ?? false}
        name={model.flagConfirmation?.values.name}
        cancel={model.cancelFlagChange}
        confirm={model.confirmFlagChange}
        pending={model.saving}
        error={model.saveError}
      />
      <StaffConfirmation
        action={model.confirmation}
        cancel={model.cancelAction}
        confirm={model.confirmAction}
        pending={model.actionPending}
        error={model.actionError}
      />
    </DashboardLayout>
  );
}
export function StaffPage() {
  return <AuthBoundary section='staff'>{(session) => <Workspace session={session} />}</AuthBoundary>;
}
