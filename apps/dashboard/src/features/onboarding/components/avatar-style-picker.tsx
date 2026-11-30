import { IconCheck, IconChevronDown, IconSearch } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { Input } from '@bas/ui/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger
} from '@bas/ui/components/ui/dialog';
import { ToggleGroup, ToggleGroupItem } from '@bas/ui/components/ui/toggle-group';
import { ProfileAvatar } from '@/shared/components/profile-avatar';
import { avatarStyles } from '@/shared/config/avatar-catalog';
import type { AvatarStyle } from '../types';
import { useAvatarPicker } from '../hooks/use-avatar-picker';
export function AvatarStylePicker({
  value,
  onChange,
  disabled
}: {
  value: AvatarStyle;
  onChange: (value: string) => void;
  disabled: boolean;
}) {
  const picker = useAvatarPicker();
  const current = avatarStyles.find((item) => item.value === value)!;
  return (
    <Dialog open={picker.open} onOpenChange={picker.setOpen}>
      <DialogTrigger asChild>
        <Button
          type='button'
          variant='outline'
          disabled={disabled}
          className='avatar-style-trigger'
          aria-label={`Phong cách: ${current.label}`}
          title={current.label}
        >
          <ProfileAvatar src={`https://api.dicebear.com/10.x/${value}/svg?seed=style-preview`} name='' />
          <span className='avatar-style-current-label'>{current.label}</span>
          <IconChevronDown aria-hidden='true' />
        </Button>
      </DialogTrigger>
      <DialogContent className='avatar-style-dialog'>
        <DialogHeader>
          <DialogTitle>Chọn phong cách</DialogTitle>
          <DialogDescription>61 phong cách cho ảnh đại diện của bạn.</DialogDescription>
        </DialogHeader>
        <div className='search-field'>
          <IconSearch aria-hidden='true' />
          <Input
            type='search'
            aria-label='Tìm phong cách avatar'
            placeholder='Tìm phong cách…'
            value={picker.search}
            onChange={(event) => picker.setSearch(event.target.value)}
          />
        </div>
        <ToggleGroup
          type='single'
          value={picker.group}
          onValueChange={picker.setGroup}
          variant='outline'
          className='avatar-style-groups'
          aria-label='Nhóm phong cách'
        >
          {['Tất cả', 'Nhân vật', 'Vui nhộn', 'Điểm ảnh', 'Trừu tượng'].map((group) => (
            <ToggleGroupItem key={group} value={group}>
              {group}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <div className='avatar-style-results'>
          <div className='avatar-style-grid' role='group' aria-label='Phong cách avatar'>
            {picker.items.map((item) => (
              <Button
                key={item.value}
                type='button'
                variant='outline'
                className='avatar-style-option'
                aria-pressed={item.value === value}
                onClick={() => {
                  onChange(item.value);
                  picker.setOpen(false);
                }}
              >
                <ProfileAvatar src={`https://api.dicebear.com/10.x/${item.value}/svg?seed=style-preview`} name='' />
                <span>{item.label}</span>
                {item.value === value && <IconCheck aria-hidden='true' />}
              </Button>
            ))}
          </div>
          {!picker.count && <p className='avatar-style-empty'>Không tìm thấy phong cách phù hợp.</p>}
          {picker.hasMore && (
            <Button type='button' variant='ghost' onClick={picker.showMore}>
              Xem thêm phong cách
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
