import { createFileRoute } from '@tanstack/react-router';
import { ProfilePage } from '@/features/profile';
export const Route = createFileRoute('/profile')({
  head: () => ({ meta: [{ title: 'Hồ sơ của tôi — BAS Workspace' }] }),
  component: ProfilePage
});
