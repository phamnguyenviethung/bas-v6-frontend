import { Link } from '@tanstack/react-router';
import {
  IconArrowUpRight,
  IconCalendar,
  IconEdit,
  IconMail,
  IconRefresh,
  IconRobot,
  IconShieldCheck,
  IconSparkles
} from '@tabler/icons-react';
import { AuthBoundary } from '@/features/auth';
import { DashboardLayout } from '@/shared/layouts/dashboard-layout';
import { ProfileAvatar } from '@/shared/components/profile-avatar';
import type { DashboardSession } from '@/shared/types';
import { Badge } from '@bas/ui/components/ui/badge';
import { Button } from '@bas/ui/components/ui/button';
import { Alert, AlertDescription } from '@bas/ui/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@bas/ui/components/ui/tabs';
import { ToggleGroup, ToggleGroupItem } from '@bas/ui/components/ui/toggle-group';
import { Skeleton } from '@bas/ui/components/ui/skeleton';
import { ProfileEditor } from '../components/profile-editor';
import { McpTokenCard } from '../components/mcp-token-card';
import { ProfileStatistics } from '../components/profile-statistics';
import { useProfile } from '../hooks/use-profile';
import { formatDateTime } from '@bas/utils';
import { profileDate, profileNumber } from '../format';
function Workspace({ session }: { session: DashboardSession }) {
  const { user } = session;
  const model = useProfile(user);
  const nickname = user.profile.nickname || user.name;
  return (
    <DashboardLayout session={session} section='profile'>
      <div className='profile-page'>
        <div className='page-heading'>
          <div>
            <span className='profile-eyebrow'>GÓC NHỎ CHÍNH CHỦ</span>
            <h1>
              Hồ sơ của tôi<span className='profile-heading-dot'>.</span>
            </h1>
            <p>Đằng sau những cú duyệt bài là một con người thú vị.</p>
          </div>
          {model.canReadCfs && (
            <Button variant='outline' asChild>
              <Link to='/moderation'>
                Duyệt bài thôi <IconArrowUpRight data-icon='inline-end' aria-hidden='true' />
              </Link>
            </Button>
          )}
        </div>
        <section className='profile-passport' aria-labelledby='profile-name'>
          <div className='profile-passport-art' aria-hidden='true'>
            <span>BAS</span>
            <IconSparkles />
          </div>
          <div className='profile-person'>
            <div className='profile-avatar-ring'>
              <ProfileAvatar src={user.image} name={nickname} large />
            </div>
            <div className='profile-person-copy'>
              <span className='profile-eyebrow'>
                THÀNH VIÊN BAS{user.profile.generation ? ` · GEN ${user.profile.generation}` : ''}
              </span>
              <h2 id='profile-name'>{nickname}</h2>
              <p>{user.profile.description || 'Nhân vật này chưa viết tiểu sử. Có lẽ đang bận tạo huyền thoại.'}</p>
              <div className='profile-role-list'>
                {user.isSuperAdmin && <Badge>Super Admin</Badge>}
                {user.roles.map((role) => (
                  <Badge variant='secondary' key={role.id}>
                    <IconShieldCheck aria-hidden='true' />
                    {role.name}
                  </Badge>
                ))}
                <Badge variant='outline'>
                  {user.profile.workingStatus === 'active' ? 'Đang đồng hành' : 'Tạm nghỉ công tác'}
                </Badge>
              </div>
            </div>
          </div>
          <div className='profile-passport-footer'>
            <span>
              <IconMail aria-hidden='true' />
              {user.email}
            </span>
            <span>
              <IconCalendar aria-hidden='true' />
              Gia nhập {profileDate(user.profile.createdAt)}
            </span>
          </div>
        </section>
        <Tabs defaultValue={model.canReadCfs ? 'overview' : 'edit'} className='profile-tabs'>
          <TabsList aria-label='Nội dung hồ sơ'>
            {model.canReadCfs && (
              <TabsTrigger value='overview'>
                <IconSparkles aria-hidden='true' />
                Phong độ & thành tích
              </TabsTrigger>
            )}
            <TabsTrigger value='edit'>
              <IconEdit aria-hidden='true' />
              Chỉnh sửa hồ sơ
            </TabsTrigger>
            <TabsTrigger value='mcp'>
              <IconRobot aria-hidden='true' />
              Khóa Trợ lý AI (MCP)
            </TabsTrigger>
          </TabsList>
          {model.canReadCfs && (
            <TabsContent value='overview'>
              <div className='profile-section-heading'>
                <div>
                  <h2>Bảng phong độ cá nhân</h2>
                  <p>Mọi con số bên dưới thuộc khoảng thời gian bạn chọn.</p>
                </div>
                <div className='profile-period-controls'>
                  <ToggleGroup
                    type='single'
                    variant='outline'
                    value={String(model.days)}
                    onValueChange={model.setDays}
                    aria-label='Khoảng thời gian thống kê'
                  >
                    {[7, 15, 30].map((days) => (
                      <ToggleGroupItem value={String(days)} key={days}>
                        {days} ngày
                      </ToggleGroupItem>
                    ))}
                  </ToggleGroup>
                  <Button
                    variant='ghost'
                    size='icon'
                    onClick={model.refresh}
                    disabled={model.refreshing}
                    aria-label='Làm mới thống kê'
                  >
                    <IconRefresh className={model.refreshing ? 'spin' : undefined} aria-hidden='true' />
                  </Button>
                </div>
              </div>
              {model.error && (
                <Alert variant='destructive'>
                  <AlertDescription role='alert'>
                    {model.error}{' '}
                    <Button variant='outline' onClick={model.refresh}>
                      Thử lại
                    </Button>
                  </AlertDescription>
                </Alert>
              )}
              {model.loading && (
                <div className='profile-loading' role='status'>
                  <span className='sr-only'>Đang tải thống kê cá nhân</span>
                  <Skeleton className='h-28 w-full' />
                  <Skeleton className='h-80 w-full' />
                </div>
              )}
              {model.data && model.stats && (
                <>
                  <div className='profile-level'>
                    <span className='profile-level-icon'>
                      <IconSparkles aria-hidden='true' />
                    </span>
                    <div>
                      <span>DANH HIỆU TRONG KỲ</span>
                      <strong>{model.stats.title}</strong>
                    </div>
                    <div className='profile-level-progress'>
                      <div>
                        <span>Mốc tiếp theo</span>
                        <strong>
                          {profileNumber(model.stats.processed)} / {profileNumber(model.stats.nextMilestone)} bài
                        </strong>
                      </div>
                      <div
                        role='progressbar'
                        aria-label='Tiến độ mốc xử lý tiếp theo'
                        aria-valuemin={0}
                        aria-valuemax={model.stats.nextMilestone}
                        aria-valuenow={model.stats.processed}
                      >
                        <span style={{ width: `${(model.stats.processed / model.stats.nextMilestone) * 100}%` }} />
                      </div>
                    </div>
                  </div>
                  <ProfileStatistics data={model.data} stats={model.stats} />
                  <p className='profile-data-note'>
                    Cập nhật {formatDateTime(model.data.generatedAt)} · Múi giờ Việt Nam · Tự làm mới mỗi phút
                  </p>
                </>
              )}
            </TabsContent>
          )}
          <TabsContent value='edit'>
            <div className='profile-section-heading'>
              <div>
                <h2>Một chút mới mẻ cho chính mình</h2>
                <p>Email, vai trò và thông tin công tác do quản trị viên quản lý.</p>
              </div>
            </div>
            <ProfileEditor user={user} />
          </TabsContent>
          <TabsContent value='mcp'>
            <div className='profile-section-heading'>
              <div>
                <h2>Kết nối Trợ lý AI (Claude Desktop & ChatGPT)</h2>
                <p>Khóa xác thực cá nhân dành riêng cho bạn để kiểm duyệt confession bằng AI.</p>
              </div>
            </div>
            <McpTokenCard user={user} />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
export function ProfilePage() {
  return <AuthBoundary>{(session) => <Workspace session={session} />}</AuthBoundary>;
}
