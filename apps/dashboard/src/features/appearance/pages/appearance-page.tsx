import {
  IconArrowUpRight,
  IconCheck,
  IconChristmasTree,
  IconDeviceDesktop,
  IconDeviceMobile,
  IconFlower,
  IconLayoutDashboard,
  IconLeaf,
  IconLoader2,
  IconMessageCircle,
  IconMoon,
  IconSparkles,
  IconSun
} from '@tabler/icons-react';
import { formatDateTime } from '@bas/utils';
import { AuthBoundary } from '@/features/auth';
import { DashboardLayout } from '@/shared/layouts/dashboard-layout';
import { isThemeId, type ThemeId } from '@/shared/theme/types';
import type { DashboardSession } from '@/shared/types';
import { Button } from '@bas/ui/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@bas/ui/components/ui/card';
import { Switch } from '@bas/ui/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@bas/ui/components/ui/tabs';
import { ToggleGroup, ToggleGroupItem } from '@bas/ui/components/ui/toggle-group';
import { Field, FieldDescription, FieldGroup, FieldLabel } from '@bas/ui/components/field';
import { Alert, AlertDescription } from '@bas/ui/components/ui/alert';
import { Skeleton } from '@bas/ui/components/ui/skeleton';
import { DashboardPreview } from '../components/dashboard-preview';
import { ThemeSchedules } from '../components/theme-schedules';
import { useAppearanceSettings } from '../hooks/use-appearance-settings';
import { useThemeSchedules } from '../hooks/use-theme-schedules';
import type { AppearanceTarget } from '../types';

const presetMeta: ReadonlyArray<{
  id: ThemeId;
  name: string;
  ariaLabel: string;
  Icon: typeof IconLeaf;
}> = [
  { id: 'default', name: 'Mặc định', ariaLabel: 'Theme Mặc định', Icon: IconLeaf },
  { id: 'xmas', name: 'Xmas', ariaLabel: 'Theme Xmas', Icon: IconChristmasTree },
  { id: 'new-year', name: 'Tết Tây', ariaLabel: 'Theme Tết Tây', Icon: IconSparkles },
  { id: 'tet', name: 'Tết cổ truyền', ariaLabel: 'Theme Tết cổ truyền', Icon: IconFlower }
];

const targetCopy: Record<
  AppearanceTarget,
  {
    themeSubtitle: string;
    themeAriaLabel: string;
    descriptions: Record<ThemeId, string>;
    decorSubtitle: string;
    decorHints: Record<ThemeId, string>;
    effectsHints: Record<ThemeId, string>;
    previewSubtitle: string;
    previewTitle: string;
  }
> = {
  confessions: {
    themeSubtitle: 'Áp dụng cho toàn web; mỗi người vẫn tự chọn sáng hoặc tối.',
    themeAriaLabel: 'Theme Confessions',
    descriptions: {
      default: 'Nhẹ nhàng, xanh mát.',
      xmas: 'Góc thư mùa đông.',
      'new-year': 'Giao thừa & khởi đầu mới.',
      tet: 'Xuân ba miền · Đào Mai sum vầy.'
    },
    decorSubtitle: 'Decor nằm quanh nội dung để người đọc dễ tập trung.',
    decorHints: {
      default: 'Sticker sổ tay, hoa và sao nhỏ quanh trang.',
      xmas: 'Mũ Santa, dây đèn, cây thông, hộp thư và kẹo gậy.',
      'new-year': 'Trăng sao, đồng hồ giao thừa, lọ sao ước, lịch 01/01 và pháo hoa nét mảnh.',
      tet: 'Nón lá, cành hoa đào – hoa mai, bánh chưng/tét, chậu quất và bao lì xì.'
    },
    effectsHints: {
      default: 'Theme Mặc định dùng decor tĩnh.',
      xmas: 'Tuyết nhẹ, đèn ấm. Tự dừng khi nhập bài.',
      'new-year': 'Sao lấp lánh nhẹ, ánh pháo hoa dịu. Tự dừng khi nhập bài.',
      tet: 'Cánh hoa đào – mai rơi nhẹ. Tự dừng khi nhập bài.'
    },
    previewSubtitle: 'Nội dung mẫu, không gửi bài.',
    previewTitle: 'Xem trước theme Confessions'
  },
  dashboard: {
    themeSubtitle: 'Áp dụng cho toàn Workspace; mỗi người vẫn tự chọn sáng hoặc tối.',
    themeAriaLabel: 'Theme Dashboard',
    descriptions: {
      default: 'Gọn gàng, xanh dịu.',
      xmas: 'Ấm áp, nhẹ nhàng mùa lễ hội.',
      'new-year': 'Xanh đêm, ánh vàng tinh tế.',
      tet: 'Đỏ son, vàng kim ấm áp.'
    },
    decorSubtitle: 'Trang trí nhẹ ở header, sidebar, thẻ chào và nút bấm, giữ bảng dữ liệu sạch sẽ.',
    decorHints: {
      default: 'Giao diện phẳng, giữ bảng dữ liệu sạch sẽ.',
      xmas: 'Mũ Santa, nhánh thông, dây đèn, tuyết phủ thẻ chào và điểm nhấn nút bấm.',
      'new-year': 'Trăng sao, dây sao vàng, pháo hoa mảnh, vòm sao thẻ chào và điểm nhấn nút bấm.',
      tet: 'Nón lá, dây hoa xuân, cành đào – mai, sóng mây thẻ chào và hoa trên nút bấm.'
    },
    effectsHints: {
      default: 'Theme Mặc định dùng giao diện tĩnh.',
      xmas: 'Tuyết rơi nhẹ, đèn ấm dịu. Tự dừng khi thao tác nhập liệu.',
      'new-year': 'Sao trôi nhẹ, ánh đèn vàng dịu. Tự dừng khi thao tác nhập liệu.',
      tet: 'Cánh hoa đào – mai rơi chậm, nhẹ mắt. Tự dừng khi thao tác nhập liệu.'
    },
    previewSubtitle: 'Mô phỏng header, sidebar và bảng màu Workspace.',
    previewTitle: 'Xem trước theme Dashboard'
  }
};

function TargetWorkspace({ userId, target }: { userId: string; target: AppearanceTarget }) {
  const model = useAppearanceSettings(userId, target);
  const copy = targetCopy[target];
  const unavailable = model.loading || model.saving;
  const decorId = `${target}-decor`;
  const effectsId = `${target}-effects`;

  return (
    <>
      {model.notice && (
        <Alert className='appearance-notice'>
          <AlertDescription role='status'>{model.notice}</AlertDescription>
        </Alert>
      )}
      {model.error && (
        <Alert variant='destructive' className='appearance-notice'>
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
                <CardDescription>{copy.themeSubtitle}</CardDescription>
              </CardHeader>
              <CardContent>
                <ToggleGroup
                  type='single'
                  value={model.values.themeId}
                  onValueChange={(id) => {
                    if (isThemeId(id)) model.chooseTheme(id);
                  }}
                  disabled={unavailable}
                  className='appearance-presets'
                  aria-label={copy.themeAriaLabel}
                >
                  {presetMeta.map(({ id, name, ariaLabel, Icon }) => (
                    <ToggleGroupItem key={id} value={id} className='appearance-preset' aria-label={ariaLabel}>
                      <span className={`appearance-swatch appearance-swatch-${id}`} aria-hidden='true'>
                        <Icon />
                        <span />
                        <span />
                        <span />
                      </span>
                      <span className='appearance-preset-name'>
                        {name}
                        {model.values.themeId === id && <IconCheck aria-hidden='true' />}
                      </span>
                      <span className='appearance-preset-description'>{copy.descriptions[id]}</span>
                    </ToggleGroupItem>
                  ))}
                </ToggleGroup>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Trang trí &amp; hiệu ứng</CardTitle>
                <CardDescription>{copy.decorSubtitle}</CardDescription>
              </CardHeader>
              <CardContent>
                <FieldGroup>
                  <Field orientation='horizontal'>
                    <div className='appearance-field-content'>
                      <FieldLabel htmlFor={decorId}>Trang trí</FieldLabel>
                      <FieldDescription>{copy.decorHints[model.values.themeId]}</FieldDescription>
                    </div>
                    <Switch
                      id={decorId}
                      checked={model.values.decorEnabled}
                      disabled={unavailable}
                      onCheckedChange={model.setDecor}
                    />
                  </Field>
                  <Field orientation='horizontal'>
                    <div className='appearance-field-content'>
                      <FieldLabel htmlFor={effectsId}>Hiệu ứng</FieldLabel>
                      <FieldDescription>{copy.effectsHints[model.values.themeId]}</FieldDescription>
                    </div>
                    <Switch
                      id={effectsId}
                      checked={model.values.effectsEnabled}
                      disabled={unavailable || !model.values.decorEnabled || model.values.themeId === 'default'}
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
                  <CardDescription>{copy.previewSubtitle}</CardDescription>
                </div>
                {model.previewUrl && (
                  <Button asChild variant='outline' size='sm'>
                    <a href={model.previewUrl} target='_blank' rel='noreferrer'>
                      Mở rộng
                      <IconArrowUpRight aria-hidden='true' />
                    </a>
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className='appearance-preview-toolbar'>
                <ToggleGroup
                  type='single'
                  value={model.previewMode}
                  onValueChange={(value) => {
                    if (value === 'light' || value === 'dark') model.setPreviewMode(value);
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
                  onValueChange={(value) => {
                    if (value) model.setPreviewMobile(value === 'mobile');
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
                  {model.previewUrl ? (
                    <iframe src={model.previewUrl} title={copy.previewTitle} loading='lazy' />
                  ) : (
                    <div className='appearance-preview-scaled' role='img' aria-label={copy.previewTitle}>
                      <DashboardPreview values={model.values} mode={model.previewMode} mobile={model.previewMobile} />
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
}

function Workspace({ session }: { session: DashboardSession }) {
  const schedules = useThemeSchedules(session.user.id);
  return (
    <DashboardLayout session={session} section='appearance'>
      <div className='page-heading'>
        <div>
          <h1>Giao diện</h1>
          <p>Tùy chỉnh theme, trang trí và hiệu ứng cho Confessions và Dashboard.</p>
        </div>
      </div>
      <ThemeSchedules model={schedules} />
      <div className='appearance-section-heading'>
        <h2>Theme mặc định</h2>
        <p>Mỗi app có theme mặc định riêng, dùng khi không có lịch nào đang chạy.</p>
      </div>
      <Tabs defaultValue='confessions' className='appearance-tabs'>
        <TabsList aria-label='Ứng dụng cấu hình giao diện'>
          <TabsTrigger value='confessions'>
            <IconMessageCircle aria-hidden='true' />
            Confessions
          </TabsTrigger>
          <TabsTrigger value='dashboard'>
            <IconLayoutDashboard aria-hidden='true' />
            Dashboard
          </TabsTrigger>
        </TabsList>
        <TabsContent value='confessions'>
          <TargetWorkspace userId={session.user.id} target='confessions' />
        </TabsContent>
        <TabsContent value='dashboard'>
          <TargetWorkspace userId={session.user.id} target='dashboard' />
        </TabsContent>
      </Tabs>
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
