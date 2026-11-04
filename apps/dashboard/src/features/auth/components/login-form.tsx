import { IconArrowRight, IconEye, IconEyeOff, IconMessageCircle } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { Input } from '@bas/ui/components/ui/input';
import { Alert, AlertDescription } from '@bas/ui/components/ui/alert';
import { Field, FieldGroup, FieldLabel } from '@bas/ui/components/field';
import { Separator } from '@bas/ui/components/ui/separator';
import googleLogo from '../assets/google-g.png';
import { ThemeToggle } from '@/shared/components/theme-toggle';
import { useLoginForm } from '../hooks/use-login-form';
export function LoginForm({ connectionError, onRetry }: { connectionError?: string; onRetry: () => void }) {
  const form = useLoginForm();
  return (
    <main className='login-page'>
      <header className='login-header'>
        <div className='login-brand' aria-label='BAS'>
          <span>
            <IconMessageCircle aria-hidden='true' stroke={1.8} />
          </span>
          <strong>BAS</strong>
        </div>
        <div className='login-theme'>
          <ThemeToggle />
        </div>
      </header>
      <div className='login-content'>
        <section className='login-panel' aria-labelledby='login-title'>
          <div className='login-heading'>
            <h1 id='login-title'>Chào mừng trở lại</h1>
            <p>Đăng nhập vào không gian quản trị BAS.</p>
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
            <img src={googleLogo} alt='' width={20} height={20} />
            Tiếp tục với Google
          </Button>
        </section>
        <p className='login-copyright'>BAS · Không gian quản trị</p>
      </div>
    </main>
  );
}
