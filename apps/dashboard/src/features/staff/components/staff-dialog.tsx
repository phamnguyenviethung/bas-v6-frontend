import { IconTrash, IconX } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from '@bas/ui/components/ui/dialog';
import { Input } from '@bas/ui/components/ui/input';
import { Switch } from '@bas/ui/components/ui/switch';
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '@bas/ui/components/field';
import { FilterSelect } from '@/shared/components/filter-select';
import { QueryError } from '@/shared/components/query-feedback';
import type { RoleRecord, StaffConfirmation, StaffFormValues, StaffUser } from '../types';
import { RolePicker } from './role-picker';
type Props = {
  open: boolean;
  close: () => void;
  creating: boolean;
  currentUserId: string;
  user?: StaffUser;
  loading: boolean;
  error?: string;
  retry: () => void;
  values: StaffFormValues;
  errors: Partial<Record<keyof StaffFormValues, string>>;
  update: (patch: Partial<StaffFormValues>) => void;
  save: () => void;
  saving: boolean;
  saveError?: string;
  roles: RoleRecord[];
  rolesLoading: boolean;
  rolesError?: string;
  retryRoles: () => void;
  roleDraft: string[];
  setRoleDraft: (ids: string[]) => void;
  rolesChanged: boolean;
  ask: (action: StaffConfirmation) => void;
};
export function StaffDialog(props: Props) {
  const own = props.user?.id === props.currentUserId;
  const textFields = [
    { key: 'name', label: 'Họ tên', type: 'text', required: true },
    { key: 'email', label: 'Email đăng nhập', type: 'email', required: true },
    ...(props.creating
      ? [{ key: 'password', label: 'Mật khẩu ban đầu (tùy chọn)', type: 'password', required: false }]
      : [])
  ] as const;
  return (
    <Dialog
      open={props.open}
      onOpenChange={(open) => {
        if (!open && !props.saving) props.close();
      }}
    >
      <DialogContent className='staff-dialog' showCloseButton={false}>
        <DialogHeader className='detail-dialog-header'>
          <div>
            <DialogTitle>{props.creating ? 'Thêm nhân sự' : 'Quản lý nhân sự'}</DialogTitle>
            <DialogDescription>
              {props.creating ? 'Tạo tài khoản và hồ sơ nhân sự BAS.' : (props.user?.email ?? 'Đang tải thông tin…')}
            </DialogDescription>
          </div>
          <DialogClose asChild>
            <Button variant='ghost' size='icon' aria-label='Đóng quản lý nhân sự' disabled={props.saving}>
              <IconX aria-hidden='true' />
            </Button>
          </DialogClose>
        </DialogHeader>
        <div className='staff-dialog-body'>
          {props.error ? (
            <QueryError message={props.error} onRetry={props.retry} />
          ) : props.loading ? (
            <p role='status'>Đang tải nhân sự…</p>
          ) : (
            <>
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  props.save();
                }}
                aria-label='Thông tin nhân sự'
              >
                <h3 className='staff-form-heading'>Tài khoản đăng nhập</h3>
                <FieldGroup>
                  {textFields.map((field) => (
                    <Field key={field.key} data-invalid={Boolean(props.errors[field.key as keyof StaffFormValues])}>
                      <FieldLabel htmlFor={`staff-${field.key}`}>{field.label}</FieldLabel>
                      <Input
                        id={`staff-${field.key}`}
                        type={field.type}
                        required={field.required}
                        maxLength={field.key === 'password' ? 128 : field.key === 'name' ? 200 : 320}
                        autoComplete={field.key === 'password' ? 'new-password' : 'off'}
                        value={String(props.values[field.key as keyof StaffFormValues])}
                        aria-invalid={Boolean(props.errors[field.key as keyof StaffFormValues])}
                        aria-describedby={
                          props.errors[field.key as keyof StaffFormValues] ? `staff-${field.key}-error` : undefined
                        }
                        onChange={(event) => props.update({ [field.key]: event.target.value })}
                        disabled={props.saving}
                      />
                      {props.errors[field.key as keyof StaffFormValues] && (
                        <FieldError id={`staff-${field.key}-error`}>
                          {props.errors[field.key as keyof StaffFormValues]}
                        </FieldError>
                      )}
                      {field.key === 'password' && (
                        <FieldDescription>Để trống nếu nhân sự chỉ đăng nhập bằng Google.</FieldDescription>
                      )}
                      {field.key === 'email' && !props.creating && (
                        <FieldDescription>Đổi email sẽ yêu cầu liên kết Google lại bằng email mới.</FieldDescription>
                      )}
                    </Field>
                  ))}
                </FieldGroup>
                <h3 className='staff-form-heading'>Hồ sơ nhân sự</h3>
                <FieldGroup>
                  <Field data-invalid={Boolean(props.errors.nickname)}>
                    <FieldLabel htmlFor='staff-nickname'>
                      Nickname <span className='table-muted'>(tùy chọn)</span>
                    </FieldLabel>
                    <Input
                      id='staff-nickname'
                      value={props.values.nickname}
                      maxLength={80}
                      onChange={(event) => props.update({ nickname: event.target.value })}
                      disabled={props.saving}
                      aria-invalid={Boolean(props.errors.nickname)}
                      aria-describedby={props.errors.nickname ? 'staff-nickname-error' : 'staff-nickname-help'}
                    />
                    {props.errors.nickname && (
                      <FieldError id='staff-nickname-error'>{props.errors.nickname}</FieldError>
                    )}
                    <FieldDescription id='staff-nickname-help'>
                      Tên hiển thị khi xử lý confession. Người gửi có thể thấy nickname này.
                    </FieldDescription>
                  </Field>
                  <Field data-invalid={Boolean(props.errors.generation)}>
                    <FieldLabel htmlFor='staff-generation'>Generation</FieldLabel>
                    <Input
                      id='staff-generation'
                      type='number'
                      min={1}
                      max={2147483647}
                      step={1}
                      value={props.values.generation}
                      disabled={props.saving}
                      aria-invalid={Boolean(props.errors.generation)}
                      aria-describedby={props.errors.generation ? 'staff-generation-error' : undefined}
                      onChange={(event) => props.update({ generation: event.target.value })}
                    />
                    {props.errors.generation && (
                      <FieldError id='staff-generation-error'>{props.errors.generation}</FieldError>
                    )}
                  </Field>
                  <Field data-invalid={Boolean(props.errors.dob)}>
                    <FieldLabel htmlFor='staff-dob'>Ngày sinh</FieldLabel>
                    <Input
                      id='staff-dob'
                      type='date'
                      value={props.values.dob}
                      disabled={props.saving}
                      aria-invalid={Boolean(props.errors.dob)}
                      aria-describedby={props.errors.dob ? 'staff-dob-error' : undefined}
                      onChange={(event) => props.update({ dob: event.target.value })}
                    />
                    {props.errors.dob && <FieldError id='staff-dob-error'>{props.errors.dob}</FieldError>}
                  </Field>
                  <Field>
                    <FieldLabel>Giới tính</FieldLabel>
                    <FilterSelect
                      label='Giới tính nhân sự'
                      value={props.values.sex || 'unset'}
                      disabled={props.saving}
                      onChange={(value) =>
                        props.update({ sex: value === 'male' || value === 'female' || value === 'other' ? value : '' })
                      }
                      options={[
                        { value: 'unset', label: 'Chưa cung cấp' },
                        { value: 'male', label: 'Nam' },
                        { value: 'female', label: 'Nữ' },
                        { value: 'other', label: 'Khác' }
                      ]}
                    />
                  </Field>
                  <Field>
                    <FieldLabel>Trạng thái làm việc</FieldLabel>
                    <FilterSelect
                      label='Trạng thái làm việc của nhân sự'
                      value={props.values.workingStatus}
                      disabled={props.saving}
                      onChange={(value) =>
                        props.update({ workingStatus: value === 'inactive' ? 'inactive' : 'active' })
                      }
                      options={[
                        { value: 'active', label: 'Đang hoạt động' },
                        { value: 'inactive', label: 'Ngừng hoạt động' }
                      ]}
                    />
                  </Field>
                  <Field data-disabled={own || props.saving}>
                    <FieldLabel htmlFor='staff-super-admin'>Super Admin</FieldLabel>
                    <Switch
                      id='staff-super-admin'
                      checked={props.values.isSuperAdmin}
                      disabled={own || props.saving}
                      onCheckedChange={(isSuperAdmin) => props.update({ isSuperAdmin })}
                    />
                    <FieldDescription>
                      {own
                        ? 'Bạn không thể tự gỡ quyền Super Admin.'
                        : 'Có toàn quyền hệ thống, vượt qua mọi kiểm tra role và permission.'}
                    </FieldDescription>
                  </Field>
                  <Field data-disabled={own || props.saving}>
                    <FieldLabel htmlFor='staff-active'>Cho phép truy cập</FieldLabel>
                    <Switch
                      id='staff-active'
                      checked={props.values.isActive}
                      disabled={own || props.saving}
                      onCheckedChange={(isActive) => props.update({ isActive })}
                    />
                    <FieldDescription>
                      {own ? 'Bạn không thể tự khóa tài khoản.' : 'Tắt để chặn đăng nhập và quyền truy cập ngay.'}
                    </FieldDescription>
                  </Field>
                </FieldGroup>
                {props.creating && (
                  <section className='staff-permissions'>
                    {props.rolesError ? (
                      <QueryError message={props.rolesError} onRetry={props.retryRoles} />
                    ) : (
                      <RolePicker
                        id='new-staff-roles'
                        roles={props.roles}
                        value={props.values.roleIds}
                        onChange={(roleIds) => props.update({ roleIds })}
                        disabled={props.saving || props.rolesLoading}
                      />
                    )}
                  </section>
                )}
                {props.saveError && (
                  <p className='inline-error' role='alert'>
                    {props.saveError}
                  </p>
                )}
                <div className='staff-form-actions'>
                  <Button type='button' variant='outline' onClick={props.close} disabled={props.saving}>
                    Hủy
                  </Button>
                  <Button
                    type='submit'
                    disabled={props.saving || (props.creating && (props.rolesLoading || Boolean(props.rolesError)))}
                  >
                    {props.saving ? 'Đang lưu…' : props.creating ? 'Tạo nhân sự' : 'Lưu thông tin'}
                  </Button>
                </div>
              </form>
              {!props.creating && props.user && (
                <>
                  <section className='staff-permissions'>
                    <h3>Quyền truy cập</h3>
                    <p>Quyền là tổng quyền từ các vai trò được gán. Super Admin luôn có toàn quyền.</p>
                    {props.rolesError ? (
                      <QueryError message={props.rolesError} onRetry={props.retryRoles} />
                    ) : (
                      <RolePicker
                        id='edit-staff-roles'
                        roles={props.roles}
                        value={props.roleDraft}
                        onChange={props.setRoleDraft}
                        disabled={own || props.saving || props.rolesLoading}
                      />
                    )}
                    <Button
                      variant='outline'
                      disabled={own || props.saving || !props.rolesChanged || Boolean(props.rolesError)}
                      onClick={() =>
                        props.ask({
                          kind: 'roles',
                          userId: props.user!.id,
                          name: props.user!.name,
                          roleIds: props.roleDraft
                        })
                      }
                    >
                      Lưu vai trò
                    </Button>
                    {own && <small>Bạn không thể tự thay đổi vai trò của mình.</small>}
                  </section>
                  <div className='staff-danger-zone'>
                    <div>
                      <h3>Xóa nhân sự</h3>
                      <p>Xóa vĩnh viễn tài khoản và hồ sơ.</p>
                    </div>
                    <Button
                      variant='destructive'
                      disabled={own || props.saving}
                      onClick={() => props.ask({ kind: 'delete', userId: props.user!.id, name: props.user!.name })}
                    >
                      <IconTrash data-icon='inline-start' aria-hidden='true' />
                      Xóa tài khoản
                    </Button>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
