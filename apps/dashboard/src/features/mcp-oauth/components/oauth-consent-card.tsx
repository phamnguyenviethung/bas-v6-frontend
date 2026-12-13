import { Link } from '@tanstack/react-router';
import {
  IconArrowUpRight,
  IconCheck,
  IconExternalLink,
  IconLogout,
  IconPlugConnected,
  IconShieldCheck,
  IconX
} from '@tabler/icons-react';
import { Alert, AlertDescription } from '@bas/ui/components/ui/alert';
import { Badge } from '@bas/ui/components/ui/badge';
import { Button } from '@bas/ui/components/ui/button';
import { Separator } from '@bas/ui/components/ui/separator';
import { Skeleton } from '@bas/ui/components/ui/skeleton';
import { DashboardBrand } from '@/shared/components/dashboard-brand';
import { ProfileAvatar } from '@/shared/components/profile-avatar';
import { ThemeToggle } from '@/shared/components/theme-toggle';
import type { DashboardUser } from '@/shared/types';
import type { OAuthAuthorizeModel } from '../hooks/use-oauth-authorize';

interface OAuthConsentCardProps {
  user: DashboardUser;
  model: OAuthAuthorizeModel;
  onSignOut: () => void;
  signingOut: boolean;
  signOutError?: string;
}

export function OAuthConsentCard({ user, model, onSignOut, signingOut, signOutError }: OAuthConsentCardProps) {
  const nickname = user.profile.nickname || user.name;
  const busy = model.pendingDecision !== null || signingOut;

  return (
    <main className='login-page'>
      <header className='login-header'>
        <div className='login-brand'>
          <DashboardBrand />
        </div>
        <div className='login-theme'>
          <ThemeToggle />
        </div>
      </header>

      <div className='login-content'>
        <section className='login-panel oauth-consent-panel' aria-labelledby='oauth-consent-title'>
          <div className='oauth-consent-eyebrow'>
            <Badge variant='secondary'>
              <IconPlugConnected aria-hidden='true' />
              Kết nối MCP · OAuth 2.1
            </Badge>
          </div>

          {model.completed ? (
            <div className='oauth-consent-completed'>
              <div
                className={
                  model.completed.decision === 'approved'
                    ? 'oauth-consent-status-icon approved'
                    : 'oauth-consent-status-icon denied'
                }
              >
                {model.completed.decision === 'approved' ? (
                  <IconCheck aria-hidden='true' />
                ) : (
                  <IconX aria-hidden='true' />
                )}
              </div>
              <h1 id='oauth-consent-title'>
                {model.completed.decision === 'approved' ? 'Đã xác thực thành công' : 'Đã từ chối yêu cầu'}
              </h1>
              <p>
                {model.completed.decision === 'approved'
                  ? 'Trình duyệt đang chuyển kết quả về ứng dụng AI. Nếu ứng dụng chưa tự mở lại, hãy bấm nút bên dưới hoặc quay lại ứng dụng.'
                  : 'Bạn đã từ chối cấp quyền truy cập. Có thể đóng tab này hoặc quay lại ứng dụng.'}
              </p>
              <Button asChild className='oauth-consent-primary'>
                <a href={model.completed.url}>
                  <span>Quay lại ứng dụng</span>
                  <IconExternalLink data-icon='inline-end' aria-hidden='true' />
                </a>
              </Button>
            </div>
          ) : model.loading ? (
            <div className='oauth-consent-loading' role='status' aria-label='Đang tải yêu cầu xác thực'>
              <Skeleton className='h-7 w-3/4 mx-auto' />
              <Skeleton className='h-4 w-full' />
              <Skeleton className='h-20 w-full' />
              <Skeleton className='h-12 w-full' />
            </div>
          ) : model.errorMessage || !model.request ? (
            <div className='oauth-consent-error-view'>
              <h1 id='oauth-consent-title'>Không thể tiếp tục xác thực</h1>
              <Alert variant='destructive'>
                <AlertDescription role='alert'>
                  {model.errorMessage || 'Yêu cầu xác thực không hợp lệ hoặc đã hết hạn.'}
                </AlertDescription>
              </Alert>
              <div className='oauth-consent-error-actions'>
                <Button asChild className='oauth-consent-primary'>
                  <Link to='/profile'>
                    Về trang Hồ sơ
                    <IconArrowUpRight data-icon='inline-end' aria-hidden='true' />
                  </Link>
                </Button>
                <Button type='button' variant='ghost' onClick={onSignOut} disabled={signingOut}>
                  <IconLogout aria-hidden='true' />
                  <span>Đổi tài khoản</span>
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div className='oauth-consent-heading'>
                <h1 id='oauth-consent-title'>
                  <strong>{model.request.clientName}</strong> muốn kết nối với BAS
                </h1>
                <p>Ứng dụng này yêu cầu quyền truy cập các công cụ MCP trong giới hạn quyền hạn hiện tại của bạn.</p>
              </div>

              <div className='oauth-consent-meta'>
                <div className='oauth-consent-meta-row'>
                  <span>Chuyển hướng về</span>
                  <code title={model.request.redirectUri}>{model.redirectTarget?.label}</code>
                </div>
                <div className='oauth-consent-meta-row'>
                  <span>Phạm vi</span>
                  <Badge variant='outline'>{model.request.scope}</Badge>
                </div>
              </div>

              <div className='oauth-consent-user'>
                <ProfileAvatar src={user.image} name={nickname} />
                <div className='oauth-consent-user-info'>
                  <div className='oauth-consent-user-name'>{nickname}</div>
                  <div className='oauth-consent-user-email'>{user.email}</div>
                  <div className='oauth-consent-user-roles'>
                    {user.isSuperAdmin && <Badge>Super Admin</Badge>}
                    {user.roles.map((role) => (
                      <Badge variant='secondary' key={role.id}>
                        <IconShieldCheck aria-hidden='true' />
                        {role.name}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <p className='oauth-consent-note'>
                Quyền truy cập của trợ lý AI tự động cập nhật theo vai trò của bạn và có thể thu hồi bất kỳ lúc nào tại
                mục Hồ sơ.
              </p>

              {(model.actionError || signOutError) && (
                <Alert variant='destructive' className='mb-4'>
                  <AlertDescription role='alert'>{model.actionError || signOutError}</AlertDescription>
                </Alert>
              )}

              <div className='oauth-consent-actions'>
                <Button
                  type='button'
                  className='oauth-consent-primary'
                  onClick={model.approve}
                  disabled={busy}
                  aria-busy={model.pendingDecision === 'approve'}
                >
                  <IconCheck aria-hidden='true' />
                  <span>{model.pendingDecision === 'approve' ? 'Đang xác nhận…' : 'Cho phép truy cập'}</span>
                </Button>
                <Button
                  type='button'
                  variant='outline'
                  className='oauth-consent-secondary'
                  onClick={model.deny}
                  disabled={busy}
                  aria-busy={model.pendingDecision === 'deny'}
                >
                  <IconX aria-hidden='true' />
                  <span>{model.pendingDecision === 'deny' ? 'Đang hủy…' : 'Từ chối'}</span>
                </Button>
              </div>

              <Separator className='oauth-consent-divider' />

              <div className='oauth-consent-footer'>
                <span>Không phải bạn?</span>
                <Button type='button' variant='link' onClick={onSignOut} disabled={busy}>
                  Đổi tài khoản khác
                </Button>
              </div>
            </>
          )}
        </section>
        <p className='login-copyright'>BAS · MCP Authorization</p>
      </div>
    </main>
  );
}
