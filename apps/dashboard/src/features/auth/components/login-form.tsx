import { IconArrowRight, IconEye, IconEyeOff, IconLock, IconMessageCircle } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { Input } from '@bas/ui/components/ui/input';
import { Alert, AlertDescription } from '@bas/ui/components/ui/alert';
import { Field, FieldGroup, FieldLabel } from '@bas/ui/components/field';
import { ThemeToggle } from '@/shared/components/theme-toggle';
import { useLoginForm } from '../hooks/use-login-form';
export function LoginForm({ connectionError, onRetry }: { connectionError?: string; onRetry: () => void }) {
  const form = useLoginForm();
  return (
    <main className='login-page'>
      <div className='login-panel'>
        <div className='login-panel-header'>
          <div className='login-brand'>
            <span>
              <IconMessageCircle aria-hidden='true' />
            </span>
            <strong>BAS</strong>
            <span>Workspace</span>
          </div>
          <ThemeToggle />
        </div>
        <div className='login-heading'>
          <h1>Chào mừng trở lại</h1>
          <p>Đăng nhập để quản lý nội dung và cộng đồng.</p>
        </div>
        {connectionError && (
          <Alert variant='destructive'>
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
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor='login-email'>Email</FieldLabel>
              <Input
                id='login-email'
                type='email'
                autoComplete='username'
                placeholder='ban@example.com'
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
          <Button type='submit' className='login-submit' disabled={form.pending}>
            {form.pending ? 'Đang đăng nhập…' : 'Đăng nhập'}
            <IconArrowRight data-icon='inline-end' aria-hidden='true' />
          </Button>
        </form>
        <Button type='button' variant='outline' className='login-google' onClick={form.google} disabled={form.pending}>
          Tiếp tục với Google
        </Button>
        <p className='login-note'>
          <IconLock aria-hidden='true' />
          Dành cho nhân viên và quản trị viên BAS.
        </p>
      </div>
      <p className='login-copyright'>BAS · Không gian quản trị</p>
    </main>
  );
}
