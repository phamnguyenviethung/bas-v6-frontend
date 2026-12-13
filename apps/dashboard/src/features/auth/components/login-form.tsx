import { IconArrowRight, IconEye, IconEyeOff } from '@tabler/icons-react';
import { DashboardBrand } from '@/shared/components/dashboard-brand';
import { Button } from '@bas/ui/components/ui/button';
import { Input } from '@bas/ui/components/ui/input';
import { Alert, AlertDescription } from '@bas/ui/components/ui/alert';
import { Field, FieldGroup, FieldLabel } from '@bas/ui/components/field';
import { Separator } from '@bas/ui/components/ui/separator';
import { ThemeToggle } from '@/shared/components/theme-toggle';
import { useLoginForm } from '../hooks/use-login-form';

function GoogleMark() {
  return (
    <svg width={20} height={20} viewBox='0 0 24 24' aria-hidden='true'>
      <path
        fill='#4285F4'
        d='M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z'
      />
      <path
        fill='#34A853'
        d='M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z'
      />
      <path
        fill='#FBBC05'
        d='M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z'
      />
      <path
        fill='#EA4335'
        d='M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z'
      />
    </svg>
  );
}
export function LoginForm({
  connectionError,
  onRetry,
  returnTo
}: {
  connectionError?: string;
  onRetry: () => void;
  returnTo?: string;
}) {
  const form = useLoginForm(returnTo);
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
        <section className='login-panel' aria-labelledby='login-title'>
          <div className='login-heading'>
            <h1 id='login-title'>Chào mừng trở lại</h1>
            <p>Đăng nhập vào workspace BAS.</p>
          </div>
          {connectionError && (
            <Alert variant='destructive' className='login-connection-error'>
              <AlertDescription>
                {connectionError}
                <Button type='button' variant='link' onClick={onRetry}>
                  Thử kết nối lại
                </Button>
              </AlertDescription>
            </Alert>
          )}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              form.submit();
            }}
            aria-label='Đăng nhập quản trị'
          >
            <FieldGroup className='login-fields'>
              <Field>
                <FieldLabel htmlFor='login-email'>Email</FieldLabel>
                <Input
                  id='login-email'
                  type='email'
                  autoComplete='username'
                  placeholder='ban@example.com'
                  autoCapitalize='none'
                  spellCheck={false}
                  required
                  value={form.email}
                  onChange={(event) => form.setEmail(event.target.value)}
                  disabled={form.pending}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor='login-password'>Mật khẩu</FieldLabel>
                <div className='password-field'>
                  <Input
                    id='login-password'
                    type={form.showPassword ? 'text' : 'password'}
                    autoComplete='current-password'
                    placeholder='Nhập mật khẩu của bạn'
                    required
                    value={form.password}
                    onChange={(event) => form.setPassword(event.target.value)}
                    disabled={form.pending}
                  />
                  <Button
                    type='button'
                    size='icon'
                    variant='ghost'
                    onClick={form.togglePassword}
                    aria-label={form.showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                    aria-pressed={form.showPassword}
                    disabled={form.pending}
                  >
                    {form.showPassword ? <IconEyeOff aria-hidden='true' /> : <IconEye aria-hidden='true' />}
                  </Button>
                </div>
              </Field>
            </FieldGroup>
            {form.error && (
              <Alert variant='destructive' className='login-error'>
                <AlertDescription>{form.error}</AlertDescription>
              </Alert>
            )}
            <Button type='submit' className='login-submit' disabled={form.pending} aria-busy={form.pending}>
              {form.pending ? 'Đang đăng nhập…' : 'Đăng nhập'}
              <IconArrowRight data-icon='inline-end' aria-hidden='true' />
            </Button>
          </form>
          <div className='login-divider' aria-hidden='true'>
            <Separator />
            <span>hoặc</span>
            <Separator />
          </div>
          <Button
            type='button'
            variant='secondary'
            className='login-google'
            onClick={form.google}
            disabled={form.pending}
          >
            <GoogleMark />
            Tiếp tục với Google
          </Button>
        </section>
        <p className='login-copyright'>BAS · Workspace</p>
      </div>
    </main>
  );
}
