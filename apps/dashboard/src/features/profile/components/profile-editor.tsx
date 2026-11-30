import { IconCheck, IconDeviceFloppy, IconLoader2 } from '@tabler/icons-react';
import { IdentityFields, PersonalFields, AvatarFields } from '@/features/onboarding';
import { ProfileAvatar } from '@/shared/components/profile-avatar';
import type { DashboardUser } from '@/shared/types';
import { Button } from '@bas/ui/components/ui/button';
import { Alert, AlertDescription } from '@bas/ui/components/ui/alert';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@bas/ui/components/ui/card';
import { useProfileEditor } from '../hooks/use-profile';
export function ProfileEditor({ user }: { user: DashboardUser }) {
  const model = useProfileEditor(user);
  return (
    <form
      ref={model.formRef}
      className='profile-editor'
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        model.submit();
      }}
    >
      <div className='profile-editor-main'>
        <Card>
          <CardHeader>
            <CardTitle>Bản giới thiệu chính chủ</CardTitle>
            <CardDescription>Tên thật để đồng đội biết. Nickname để đồng đội nhớ.</CardDescription>
          </CardHeader>
          <CardContent>
            <IdentityFields model={model} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Chia sẻ đến đâu, bạn chọn</CardTitle>
            <CardDescription>Thông tin chọn không tiết lộ sẽ được xóa khỏi hồ sơ.</CardDescription>
          </CardHeader>
          <CardContent>
            <PersonalFields model={model} />
          </CardContent>
        </Card>
        <div className='profile-save-bar'>
          <Button type='submit' disabled={model.saving} aria-busy={model.saving}>
            {model.saving ? (
              <IconLoader2 className='spin' aria-hidden='true' />
            ) : (
              <IconDeviceFloppy data-icon='inline-start' aria-hidden='true' />
            )}
            {model.saving ? model.savingLabel : 'Lưu phiên bản mới của tôi'}
          </Button>
          <span>Đổi diện mạo, giữ nguyên phong độ.</span>
        </div>
        {model.error && (
          <Alert variant='destructive'>
            <AlertDescription role='alert'>{model.error}</AlertDescription>
          </Alert>
        )}
        {model.saved && (
          <Alert>
            <IconCheck aria-hidden='true' />
            <AlertDescription role='status'>Đã lưu hồ sơ. Đồng đội sắp nhận ra phiên bản mới rồi.</AlertDescription>
          </Alert>
        )}
      </div>
      <Card className='profile-avatar-editor'>
        <CardHeader>
          <CardTitle>Gương mặt thương hiệu</CardTitle>
          <CardDescription>Ảnh đẹp là một lợi thế. Avatar vui cũng vậy.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className='profile-avatar-preview'>
            <ProfileAvatar src={model.avatarUrl} name={model.values.nickname} large />
          </div>
          <AvatarFields model={model} />
        </CardContent>
      </Card>
    </form>
  );
}
