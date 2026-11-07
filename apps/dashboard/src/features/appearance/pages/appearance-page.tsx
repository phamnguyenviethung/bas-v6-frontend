import {
  IconArrowUpRight,
  IconCheck,
  IconChristmasTree,
  IconDeviceDesktop,
  IconDeviceMobile,
  IconLeaf,
  IconLoader2,
  IconMoon,
  IconSun
} from '@tabler/icons-react';
import { formatDateTime } from '@bas/utils';
import { AuthBoundary } from '@/features/auth';
import { DashboardLayout } from '@/shared/layouts/dashboard-layout';
import type { DashboardSession } from '@/shared/types';
import { Button } from '@bas/ui/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@bas/ui/components/ui/card';
import { Switch } from '@bas/ui/components/ui/switch';
import { ToggleGroup, ToggleGroupItem } from '@bas/ui/components/ui/toggle-group';
import { Field, FieldDescription, FieldGroup, FieldLabel } from '@bas/ui/components/field';
import { Alert, AlertDescription } from '@bas/ui/components/ui/alert';
import { Skeleton } from '@bas/ui/components/ui/skeleton';
import { useAppearanceSettings } from '../hooks/use-appearance-settings';
function Workspace({ session }: { session: DashboardSession }) {
  const model = useAppearanceSettings(session.user.id);
  const unavailable = model.loading || model.saving;
  return (
    <DashboardLayout session={session} section='appearance'>
      <div className='page-heading'>
        <div>
          <h1>Giao diện Confessions</h1>
          <p>Một chút không khí mới cho góc chia sẻ.</p>
        </div>
      </div>
      {model.notice && (
        <Alert className='appearance-notice'>
          <AlertDescription role='status'>{model.notice}</AlertDescription>
        </Alert>
      )}
      {model.error && (
        <Alert variant='destructive'>
          <AlertDescription role='alert'>
            {model.error}
            <Button variant='outline' onClick={model.retry}>
              Thử tải lại
            </Button>
          </AlertDescription>
        </Alert>
      )}
      {model.loading ? (
        <Skeleton className='h-72 w-full' />
      ) : (
        <div className='appearance-workspace'>
          <div className='appearance-settings'>
            <Card>
              <CardHeader>
                <CardTitle>Chọn theme</CardTitle>
                <CardDescription>Áp dụng cho toàn web; mỗi người vẫn tự chọn sáng hoặc tối.</CardDescription>
              </CardHeader>
              <CardContent>
                <ToggleGroup
                  type='single'
                  value={model.values.themeId}
                  onValueChange={(id) => {
                    if (id === 'default' || id === 'xmas') model.chooseTheme(id);
                  }}
                  disabled={unavailable}
                  className='appearance-presets'
                  aria-label='Theme Confessions'
                >
                  <ToggleGroupItem value='default' className='appearance-preset' aria-label='Theme Mặc định'>
                    <span className='appearance-swatch appearance-swatch-default' aria-hidden='true'>
                      <IconLeaf />
                      <span />
                      <span />
                      <span />
                    </span>
                    <span className='appearance-preset-name'>
                      Mặc định{model.values.themeId === 'default' && <IconCheck aria-hidden='true' />}
                    </span>
                    <span className='appearance-preset-description'>Nhẹ nhàng, xanh mát.</span>
                  </ToggleGroupItem>
                  <ToggleGroupItem value='xmas' className='appearance-preset' aria-label='Theme Xmas'>
                    <span className='appearance-swatch appearance-swatch-xmas' aria-hidden='true'>
                      <IconChristmasTree />
                      <span />
                      <span />
                      <span />
                    </span>
                    <span className='appearance-preset-name'>
                      Xmas{model.values.themeId === 'xmas' && <IconCheck aria-hidden='true' />}
                    </span>
                    <span className='appearance-preset-description'>Góc thư mùa đông.</span>
                  </ToggleGroupItem>
                </ToggleGroup>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Trang trí & hiệu ứng</CardTitle>
                <CardDescription>Decor nằm quanh nội dung để người đọc dễ tập trung.</CardDescription>
              </CardHeader>
              <CardContent>
                <FieldGroup>
                  <Field orientation='horizontal'>
                    <div className='appearance-field-content'>
                      <FieldLabel htmlFor='site-decor'>Trang trí</FieldLabel>
                      <FieldDescription>Sticker và họa tiết của theme.</FieldDescription>
                    </div>
                    <Switch
                      id='site-decor'
                      checked={model.values.decorEnabled}
                      disabled={unavailable}
                      onCheckedChange={model.setDecor}
                    />
                  </Field>
                  <Field orientation='horizontal'>
                    <div className='appearance-field-content'>
                      <FieldLabel htmlFor='site-effects'>Hiệu ứng</FieldLabel>
                      <FieldDescription>
                        {model.values.themeId === 'xmas'
                          ? 'Tuyết nhẹ, đèn ấm. Tự dừng khi nhập bài.'
                          : 'Theme Mặc định dùng decor tĩnh.'}
                      </FieldDescription>
                    </div>
                    <Switch
                      id='site-effects'
                      checked={model.values.effectsEnabled}
                      disabled={unavailable || !model.values.decorEnabled || model.values.themeId !== 'xmas'}
                      onCheckedChange={model.setEffects}
                    />
                  </Field>
                </FieldGroup>
              </CardContent>
            </Card>
            <div className='appearance-actions'>
              <Button disabled={unavailable || !model.dirty} onClick={model.save}>
                {model.saving && <IconLoader2 className='spin' aria-hidden='true' />}Áp dụng
              </Button>
              <Button variant='outline' disabled={unavailable} onClick={model.reset}>
                Về mặc định
              </Button>
            </div>
            <p className='appearance-save-hint'>
              {model.dirty ? 'Có thay đổi chưa áp dụng.' : 'Đang dùng cấu hình đã lưu.'}
              {model.updatedAt && <> Cập nhật {formatDateTime(model.updatedAt)}.</>}
            </p>
          </div>
          <Card className='appearance-preview-panel'>
            <CardHeader>
              <div className='appearance-preview-heading'>
                <div>
                  <CardTitle>Xem trước</CardTitle>
                  <CardDescription>Nội dung mẫu, không gửi bài.</CardDescription>
                </div>
                <Button asChild variant='outline' size='sm'>
                  <a href={model.previewUrl} target='_blank' rel='noreferrer'>
                    Mở rộng
                    <IconArrowUpRight aria-hidden='true' />
                  </a>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className='appearance-preview-toolbar'>
                <ToggleGroup
                  type='single'
                  value={model.previewMode}
                  onValueChange={(v) => {
                    if (v === 'light' || v === 'dark') model.setPreviewMode(v);
                  }}
                  aria-label='Chế độ xem trước'
                >
                  <ToggleGroupItem value='light' aria-label='Sáng'>
                    <IconSun aria-hidden='true' />
                  </ToggleGroupItem>
                  <ToggleGroupItem value='dark' aria-label='Tối'>
                    <IconMoon aria-hidden='true' />
                  </ToggleGroupItem>
                </ToggleGroup>
                <ToggleGroup
                  type='single'
                  value={model.previewMobile ? 'mobile' : 'desktop'}
                  onValueChange={(v) => {
                    if (v) model.setPreviewMobile(v === 'mobile');
                  }}
                  aria-label='Thiết bị xem trước'
                >
                  <ToggleGroupItem value='desktop' aria-label='Máy tính'>
                    <IconDeviceDesktop aria-hidden='true' />
                  </ToggleGroupItem>
                  <ToggleGroupItem value='mobile' aria-label='Điện thoại'>
                    <IconDeviceMobile aria-hidden='true' />
                  </ToggleGroupItem>
                </ToggleGroup>
              </div>
              <div
                ref={model.previewRef}
                style={model.previewStyle}
                className='appearance-preview-viewport'
                data-mobile={model.previewMobile}
              >
                <div className='appearance-preview-canvas'>
                  <iframe src={model.previewUrl} title='Xem trước theme Confessions' loading='lazy' />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </DashboardLayout>
  );
}
export function AppearancePage() {
  return (
    <AuthBoundary section='appearance'>
      {(session) => <Workspace key={session.user.id} session={session} />}
    </AuthBoundary>
  );
}
