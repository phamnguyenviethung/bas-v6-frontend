import { Link } from '@tanstack/react-router';
import { Checkbox } from '@bas/ui/components/ui/checkbox';
import { Badge } from '@bas/ui/components/ui/badge';
import type { RoleRecord } from '../types';

export function RolePicker({
  roles,
  value,
  onChange,
  disabled = false,
  labels = {}
}: {
  roles: RoleRecord[];
  value: string[];
  onChange: (ids: string[]) => void;
  disabled?: boolean;
  labels?: Record<string, string>;
}) {
  return (
    <fieldset className='staff-role-picker' disabled={disabled}>
      <legend>Vai trò được gán</legend>
      {!roles.length && (
        <p>
          Chưa có vai trò nào. <Link to='/roles/new'>Tạo vai trò</Link>
        </p>
      )}
      {roles.map((role) => (
        <label key={role.id} className='staff-role-option' data-checked={value.includes(role.id)}>
          <Checkbox
            checked={value.includes(role.id)}
            disabled={disabled}
            onCheckedChange={(checked) =>
              onChange(checked === true ? [...value, role.id] : value.filter((item) => item !== role.id))
            }
          />
          <span>
            <strong>{role.name}</strong>
            <small>{role.code}</small>
            <span className='staff-role-badges'>
              {role.permissions.length ? (
                role.permissions.map((code) => (
                  <Badge key={code} variant='secondary'>
                    {labels[code] ?? code}
                  </Badge>
                ))
              ) : (
                <small>Chưa có quyền</small>
              )}
            </span>
          </span>
        </label>
      ))}
    </fieldset>
  );
}
