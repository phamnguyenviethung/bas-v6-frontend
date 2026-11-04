import { Checkbox } from '@bas/ui/components/ui/checkbox';
import { Field, FieldLabel } from '@bas/ui/components/field';
import type { RoleRecord } from '../types';
export function RolePicker({
  roles,
  value,
  onChange,
  disabled = false,
  id
}: {
  roles: RoleRecord[];
  value: string[];
  onChange: (ids: string[]) => void;
  disabled?: boolean;
  id: string;
}) {
  return (
    <fieldset className='staff-role-picker' disabled={disabled}>
      <legend>Vai trò được gán</legend>
      {!roles.length && <p>Chưa có vai trò nào.</p>}
      {roles.map((role) => (
        <Field orientation='horizontal' key={role.id} data-disabled={disabled}>
          <Checkbox
            id={`${id}-${role.id}`}
            checked={value.includes(role.id)}
            disabled={disabled}
            onCheckedChange={(checked) =>
              onChange(checked === true ? [...value, role.id] : value.filter((item) => item !== role.id))
            }
          />
          <FieldLabel htmlFor={`${id}-${role.id}`}>
            {role.name} <small>({role.code})</small>
          </FieldLabel>
        </Field>
      ))}
    </fieldset>
  );
}
