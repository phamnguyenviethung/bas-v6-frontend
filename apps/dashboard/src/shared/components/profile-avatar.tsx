import { Avatar, AvatarFallback, AvatarImage } from '@bas/ui/components/ui/avatar';
import { useProfileAvatar } from '../hooks/use-profile-avatar';
export function ProfileAvatar({ src, name, large = false }: { src?: string | null; name: string; large?: boolean }) {
  const image = useProfileAvatar(src);
  return (
    <Avatar className={large ? 'profile-avatar profile-avatar-large' : 'profile-avatar'}>
      <AvatarImage src={image} alt={name ? `Ảnh đại diện của ${name}` : 'Ảnh đại diện'} />
      <AvatarFallback>{name.trim().charAt(0).toUpperCase() || 'B'}</AvatarFallback>
    </Avatar>
  );
}
