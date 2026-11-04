import {
  IconArrowLeft,
  IconArrowRight,
  IconCheck,
  IconLoader2,
  IconLogout,
  IconMessageCircle
} from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { ProfileAvatar } from '@/shared/components/profile-avatar';
import { ThemeToggle } from '@/shared/components/theme-toggle';
import type { DashboardUser } from '@/shared/types';
import { useOnboarding } from '../hooks/use-onboarding';
import { IdentityStep } from '../components/identity-step';
import { AvatarStep } from '../components/avatar-step';
import { PersonalStep } from '../components/personal-step';
import type { OnboardingUser } from '../types';
const steps = [
  { label: 'Về bạn', title: 'Rất vui được gặp bạn.', description: 'Một vài thông tin để bắt đầu cùng BAS.' },
  {
    label: 'Ảnh đại diện',
    title: 'Một chút dấu ấn riêng.',
    description: 'Chọn avatar bạn thích, hoặc tải ảnh từ thiết bị.'
  },
  { label: 'Thông tin cá nhân', title: 'Thêm một chút về bạn.', description: 'Những thông tin này hoàn toàn tùy chọn.' }
];
export function OnboardingPage({
  user,
  signOut,
  signingOut,
  signOutError,
  onCompleted
}: {
  user: OnboardingUser;
  signOut: () => void;
  signingOut: boolean;
  signOutError?: string;
  onCompleted: (user: DashboardUser) => Promise<void>;
}) {
  const model = useOnboarding(user, onCompleted);
  const current = steps[model.step];
  return (
    <main className='onboarding-shell'>
      <header className='onboarding-topbar'>
        <div className='onboarding-brand'>
          <span>
            <IconMessageCircle aria-hidden='true' />
          </span>
          <strong>BAS</strong>
          <span>Workspace</span>
        </div>
        <div className='onboarding-topbar-actions'>
          <ThemeToggle />
          <Button
            variant='ghost'
            size='icon'
            aria-label='Đăng xuất'
            title='Đăng xuất'
            onClick={signOut}
            disabled={signingOut || model.saving}
          >
            <IconLogout aria-hidden='true' />
          </Button>
        </div>
      </header>
      <div className='onboarding-container'>
        <div className='onboarding-welcome'>
          <span>CHÀO MỪNG ĐẾN VỚI BAS</span>
          <h1>
            Không gian của bạn,
            <br />
            bắt đầu từ đây.
          </h1>
        </div>
        <div className='onboarding-panel'>
          <aside className='onboarding-preview'>
            <div className='onboarding-preview-person'>
              <ProfileAvatar src={model.avatarUrl} name={model.values.name} large />
              <strong>{model.values.name.trim() || 'Tên của bạn'}</strong>
              <span>{model.values.nickname.trim() ? `@${model.values.nickname.trim()}` : 'nickname'}</span>
              {model.values.description.trim() && <p>{model.values.description.trim()}</p>}
            </div>
            <div className='onboarding-preview-bottom'>
              <span className='onboarding-preview-dot' />
              Một thành viên của BAS
            </div>
          </aside>
          <div className='onboarding-workspace'>
            <nav aria-label='Các bước hoàn thiện hồ sơ'>
              <ol className='onboarding-stepper'>
                {steps.map((step, index) => (
                  <li
                    key={step.label}
                    data-current={model.step === index || undefined}
                    data-complete={model.step > index || undefined}
                  >
                    <button
                      type='button'
                      disabled={index >= model.step || model.saving}
                      onClick={() => model.goTo(index)}
                      aria-current={model.step === index ? 'step' : undefined}
                    >
                      <span>
                        {model.step > index ? <IconCheck aria-hidden='true' /> : String(index + 1).padStart(2, '0')}
                      </span>
                      <span>{step.label}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </nav>
            <form
              ref={model.formRef}
              noValidate
              onSubmit={(event) => {
                event.preventDefault();
                model.step === 2 ? model.submit() : model.next();
              }}
            >
              <div className='onboarding-step-content' key={model.step}>
                <div className='onboarding-step-heading'>
                  <p className='onboarding-step-count' aria-live='polite'>
                    Bước {model.step + 1} / 3
                  </p>
                  <h2 ref={model.headingRef} tabIndex={-1}>
                    {current.title}
                  </h2>
                  <p>{current.description}</p>
                </div>
                {model.step === 0 ? (
                  <IdentityStep model={model} />
                ) : model.step === 1 ? (
                  <AvatarStep model={model} />
                ) : (
                  <PersonalStep model={model} />
                )}
              </div>
              {model.error && (
                <p className='inline-error' role='alert'>
                  {model.error}
                </p>
              )}
              <div className='onboarding-form-actions'>
                <Button type='button' variant='ghost' onClick={model.back} disabled={model.step === 0 || model.saving}>
                  <IconArrowLeft aria-hidden='true' data-icon='inline-start' />
                  Quay lại
                </Button>
                <Button type='submit' disabled={model.saving || (Boolean(model.fileError) && model.step === 1)}>
                  {model.saving ? (
                    <>
                      <IconLoader2 aria-hidden='true' className='spin' data-icon='inline-start' />
                      {model.savingLabel}
                    </>
                  ) : model.step === 2 ? (
                    <>
                      Vào workspace
                      <IconCheck aria-hidden='true' data-icon='inline-end' />
                    </>
                  ) : (
                    <>
                      Tiếp tục
                      <IconArrowRight aria-hidden='true' data-icon='inline-end' />
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
        <p className='onboarding-account'>{user.email}</p>
        {signOutError && (
          <p className='inline-error' role='alert'>
            {signOutError}
          </p>
        )}
      </div>
    </main>
  );
}
