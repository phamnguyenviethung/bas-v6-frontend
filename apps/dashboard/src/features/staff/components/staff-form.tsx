import { Input } from '@bas/ui/components/ui/input';
import { Switch } from '@bas/ui/components/ui/switch';
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '@bas/ui/components/field';
import { FilterSelect } from '@/shared/components/filter-select';
import type { StaffFormValues } from '../types';

type Props = {
  creating: boolean;
  own: boolean;
  values: StaffFormValues;
  errors: Partial<Record<keyof StaffFormValues, string>>;
  update: (patch: Partial<StaffFormValues>) => void;
  disabled: boolean;
};

function TextField({
  name,
  label,
  props,
  type = 'text',
  max,
  required = false,
  hint,
  autoComplete = 'off'
}: {
  name: 'name' | 'email' | 'password' | 'nickname' | 'generation' | 'dob';
  label: string;
  props: Props;
  type?: string;
  max?: number;
  required?: boolean;
  hint?: string;
  autoComplete?: string;
}) {
  const error = props.errors[name];
  return (
    <Field data-invalid={Boolean(error)}>
      <FieldLabel htmlFor={`staff-${name}`}>{label}</FieldLabel>
      <Input
        id={`staff-${name}`}
        type={type}
        required={required}
        maxLength={type === 'text' || type === 'email' || type === 'password' ? max : undefined}
        inputMode={name === 'generation' ? 'numeric' : undefined}
        autoComplete={autoComplete}
        value={props.values[name]}
        disabled={props.disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `staff-${name}-error` : hint ? `staff-${name}-hint` : undefined}
        onChange={(event) => props.update({ [name]: event.target.value })}
      />
      {error && <FieldError id={`staff-${name}-error`}>{error}</FieldError>}
      {hint && !error && <FieldDescription id={`staff-${name}-hint`}>{hint}</FieldDescription>}
    </Field>
  );
}

export function StaffForm(props: Props) {
  return (
    <>
      <fieldset className='staff-section' disabled={props.disabled}>
        <legend>Tài khoản đăng nhập</legend>
        <FieldGroup>
          <TextField name='name' label='Họ tên' props={props} max={200} required />
          <TextField
            name='email'
            label='Email đăng nhập'
            props={props}
            type='email'
            max={320}
            required
            hint={props.creating ? undefined : 'Đổi email sẽ yêu cầu liên kết Google lại bằng email mới.'}
          />
          {props.creating && (
            <TextField
              name='password'
              label='Mật khẩu ban đầu (tùy chọn)'
              props={props}
              type='password'
              max={128}
              autoComplete='new-password'
              hint='Để trống nếu nhân sự chỉ đăng nhập bằng Google.'
            />
          )}
        </FieldGroup>
      </fieldset>
      <fieldset className='staff-section' disabled={props.disabled}>
        <legend>Hồ sơ nhân sự</legend>
        <FieldGroup>
          <TextField
            name='nickname'
            label='Nickname (tùy chọn)'
            props={props}
            max={80}
            hint='Tên hiển thị khi xử lý confession. Người gửi có thể thấy nickname này.'
          />
          <TextField name='generation' label='Generation' props={props} type='number' />
          <TextField name='dob' label='Ngày sinh' props={props} type='date' />
          <Field>
            <FieldLabel>Giới tính</FieldLabel>
            <FilterSelect
              label='Giới tính nhân sự'
              value={props.values.sex || 'unset'}
              disabled={props.disabled}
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
              disabled={props.disabled}
              onChange={(value) => props.update({ workingStatus: value === 'inactive' ? 'inactive' : 'active' })}
              options={[
                { value: 'active', label: 'Đang hoạt động' },
                { value: 'inactive', label: 'Ngừng hoạt động' }
              ]}
            />
          </Field>
        </FieldGroup>
        <Field orientation='horizontal' data-disabled={props.own || props.disabled} className='staff-switch-row'>
          <Switch
            id='staff-active'
            checked={props.values.isActive}
            disabled={props.own || props.disabled}
            onCheckedChange={(isActive) => props.update({ isActive })}
          />
          <div>
            <FieldLabel htmlFor='staff-active'>Cho phép truy cập</FieldLabel>
            <FieldDescription>
              {props.own ? 'Bạn không thể tự khóa tài khoản.' : 'Tắt để chặn đăng nhập và quyền truy cập ngay.'}
            </FieldDescription>
          </div>
        </Field>
      </fieldset>
    </>
  );
}
