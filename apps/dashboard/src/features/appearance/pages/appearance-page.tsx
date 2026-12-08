import {
  IconArrowUpRight,
  IconDeviceDesktop,
  IconDeviceMobile,
  IconLayoutDashboard,
  IconLoader2,
  IconMessageCircle,
  IconMoon,
  IconSun
} from '@tabler/icons-react';
import { formatDateTime } from '@bas/utils';
import { AuthBoundary } from '@/features/auth';
import { DashboardLayout } from '@/shared/layouts/dashboard-layout';
import type { ThemeId } from '@/shared/theme/types';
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
import { ThemeSelect } from '../components/theme-select';
import { ThemeSchedules } from '../components/theme-schedules';
import { useAppearanceSettings } from '../hooks/use-appearance-settings';
import { useThemeSchedules } from '../hooks/use-theme-schedules';
import type { AppearanceTarget } from '../types';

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
      'new-year': 'Pháo hoa 1/1 · New Year.',
      tet: 'Xanh BAS · Đào Mai sum vầy.',
      'womens-day': 'Xanh BAS · Hoa tặng 8/3.',
      graduation: 'Xanh BAS · Mùa phượng chia tay.',
      summer: 'Xanh BAS · Hè rực nắng.',
      exam: 'Xanh BAS · Cố lên sĩ tử.',
      'back-to-school': 'Xanh BAS · Chào năm học mới.',
      'teachers-day': 'Xanh BAS · Tri ân thầy cô 20/11.',
      vietnam: 'Xanh BAS · Tự hào Việt Nam (30/4, 2/9).'
    },
    decorSubtitle: 'Decor nằm quanh nội dung để người đọc dễ tập trung.',
    decorHints: {
      default: 'Sticker sổ tay, hoa và sao nhỏ quanh trang.',
      xmas: 'Mũ Santa, dây đèn, cây thông, hộp thư và kẹo gậy.',
      'new-year': 'Thẻ 1/1 New Year, lịch 01/01, dây sao và cụm pháo hoa trên nền xanh BAS.',
      tet: 'Nón lá, cành hoa đào – hoa mai, bánh chưng/tét, chậu quất và bao lì xì trên nền xanh BAS.',
      'womens-day': 'Bó hoa giấy kraft, nơ hồng, thiệp 8/3, hộp quà và bình tulip trên nền xanh BAS.',
      graduation: 'Cành phượng, con ve, cuốn lưu bút, áo trắng ký tên và mũ tốt nghiệp trên nền xanh BAS.',
      summer: 'Que kem, mặt trời, dưa hấu, ly trà đá, diều và dù bãi biển trên nền xanh BAS.',
      exam: 'Chồng sách, máy bay giấy, bài điểm 10, hộp xôi đỗ, bút chì 2B và máy tính trên nền xanh BAS.',
      'back-to-school': 'Trống trường, chùm bóng bay, cặp sách, vở mới, khăn quàng đỏ và băng rôn chào năm học mới trên nền xanh BAS.',
      'teachers-day': 'Bó cẩm chướng, bảng đen 20/11, bàn giáo viên, thuyền giấy và chồng sách trên nền xanh BAS.',
      vietnam: 'Cờ đỏ sao vàng, đầm sen, lũy tre, nón lá, pháo hoa và băng rôn Tự hào Việt Nam trên nền xanh BAS.'
    },
    effectsHints: {
      default: 'Theme Mặc định dùng decor tĩnh.',
      xmas: 'Tuyết nhẹ, đèn ấm. Tự dừng khi nhập bài.',
      'new-year': 'Pháo hoa nở sáng dịu hai bên trang. Tự dừng khi nhập bài.',
      tet: 'Pháo hoa xuân nở rộ hai bên trang. Tự dừng khi nhập bài.',
      'womens-day': 'Cánh hoa hồng rơi chậm hai bên trang. Tự dừng khi nhập bài.',
      graduation: 'Cánh phượng đỏ bay nghiêng hai bên trang. Tự dừng khi nhập bài.',
      summer: 'Hạt nắng lấp lánh hai bên trang. Tự dừng khi nhập bài.',
      exam: 'Máy bay giấy lượn hai bên trang. Tự dừng khi nhập bài.',
      'back-to-school': 'Bóng bay bay lên hai bên trang. Tự dừng khi nhập bài.',
      'teachers-day': 'Lá vàng rơi nhẹ hai bên trang. Tự dừng khi nhập bài.',
      vietnam: 'Sao vàng rơi nhẹ hai bên trang. Tự dừng khi nhập bài.'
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
      'new-year': 'Xanh BAS · Pháo hoa 1/1.',
      tet: 'Xanh BAS · Sắc xuân Việt.',
      'womens-day': 'Xanh BAS · Hoa tặng 8/3.',
      graduation: 'Xanh BAS · Mùa phượng chia tay.',
      summer: 'Xanh BAS · Hè rực nắng.',
      exam: 'Xanh BAS · Cố lên sĩ tử.',
      'back-to-school': 'Xanh BAS · Chào năm học mới.',
      'teachers-day': 'Xanh BAS · Tri ân thầy cô 20/11.',
      vietnam: 'Xanh BAS · Tự hào Việt Nam (30/4, 2/9).'
    },
    decorSubtitle: 'Trang trí nhẹ ở header, sidebar, thẻ chào và nút bấm, giữ bảng dữ liệu sạch sẽ.',
    decorHints: {
      default: 'Giao diện phẳng, giữ bảng dữ liệu sạch sẽ.',
      xmas: 'Mũ Santa, nhánh thông, dây đèn, tuyết phủ thẻ chào và điểm nhấn nút bấm.',
      'new-year': 'Tia pháo hoa, dây sao vàng và điểm nhấn nút bấm trên nền xanh BAS.',
      tet: 'Nón lá, dây hoa xuân, cành đào – mai và hoa trên nút bấm trên nền xanh BAS.',
      'womens-day': 'Hoa hồng cài, dây ruy băng, nhành tulip và trái tim trên nút bấm trên nền xanh BAS.',
      graduation: 'Mũ tốt nghiệp, dây hoa phượng, nhành phượng và hoa trên nút bấm trên nền xanh BAS.',
      summer: 'Kính râm, dây cờ màu, cánh diều và mặt trời trên nút bấm trên nền xanh BAS.',
      exam: 'Băng đô cổ vũ, dây giấy note, bút chì 2B và ngôi sao trên nút bấm trên nền xanh BAS.',
      'back-to-school': 'Bóng bay, dây bóng bay, bút chì buộc khăn quàng đỏ và bóng bay trên nút bấm trên nền xanh BAS.',
      'teachers-day': 'Bút đỏ cài hoa, dây thiệp, nhành cẩm chướng và hoa trên nút bấm trên nền xanh BAS.',
      vietnam: 'Cờ nhỏ, dây cờ đỏ – vàng, nhành sen và cờ trên nút bấm trên nền xanh BAS.'
    },
    effectsHints: {
      default: 'Theme Mặc định dùng giao diện tĩnh.',
      xmas: 'Tuyết rơi nhẹ, đèn ấm dịu. Tự dừng khi thao tác nhập liệu.',
      'new-year': 'Pháo hoa nở dịu ở header & thẻ chào. Tự dừng khi nhập liệu.',
      tet: 'Pháo hoa xuân nở nhẹ ở header & thẻ chào. Tự dừng khi nhập liệu.',
      'womens-day': 'Cánh hoa rơi nhẹ ở header & thẻ chào. Tự dừng khi nhập liệu.',
      graduation: 'Cánh phượng bay nhẹ ở header & thẻ chào. Tự dừng khi nhập liệu.',
      summer: 'Hạt nắng lấp lánh ở header & thẻ chào. Tự dừng khi nhập liệu.',
      exam: 'Máy bay giấy lượn ở header & thẻ chào. Tự dừng khi nhập liệu.',
      'back-to-school': 'Bóng bay bay lên ở header & thẻ chào. Tự dừng khi nhập liệu.',
      'teachers-day': 'Lá vàng rơi nhẹ ở header & thẻ chào. Tự dừng khi nhập liệu.',
      vietnam: 'Sao vàng rơi nhẹ ở header & thẻ chào. Tự dừng khi nhập liệu.'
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
                <ThemeSelect
                  id={`${target}-theme`}
                  value={model.values.themeId}
                  onChange={model.chooseTheme}
                  disabled={unavailable}
                  ariaLabel={copy.themeAriaLabel}
                  descriptions={copy.descriptions}
                />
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
