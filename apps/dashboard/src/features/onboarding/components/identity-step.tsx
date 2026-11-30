import { Input } from '@bas/ui/components/ui/input';
import { Textarea } from '@bas/ui/components/ui/textarea';
import { Field, FieldError, FieldGroup, FieldLabel } from '@bas/ui/components/field';
import type { OnboardingModel } from '../types';
export function IdentityStep({ model }: { model: OnboardingModel }) {
  return (
    <FieldGroup>
      <Field data-invalid={Boolean(model.errors.name)}>
        <FieldLabel htmlFor='onboarding-name'>
          Họ và tên <span aria-hidden='true'>*</span>
        </FieldLabel>
        <Input
          id='onboarding-name'
          autoComplete='name'
          maxLength={200}
          value={model.values.name}
          placeholder='Họ và tên của bạn'
          onChange={(event) => model.update({ name: event.target.value })}
          required
          aria-invalid={Boolean(model.errors.name)}
          aria-describedby={model.errors.name ? 'onboarding-name-error' : undefined}
          disabled={model.saving}
        />
        {model.errors.name && <FieldError id='onboarding-name-error'>{model.errors.name}</FieldError>}
      </Field>
      <Field data-invalid={Boolean(model.errors.nickname)}>
        <FieldLabel htmlFor='onboarding-nickname'>
          Nickname <span aria-hidden='true'>*</span>
        </FieldLabel>
        <Input
          id='onboarding-nickname'
          autoComplete='nickname'
          maxLength={80}
          value={model.values.nickname}
          placeholder='Tên bạn muốn mọi người gọi'
          onChange={(event) => model.update({ nickname: event.target.value })}
          required
          aria-invalid={Boolean(model.errors.nickname)}
          aria-describedby={model.errors.nickname ? 'onboarding-nickname-error' : undefined}
          disabled={model.saving}
        />
        {model.errors.nickname && <FieldError id='onboarding-nickname-error'>{model.errors.nickname}</FieldError>}
      </Field>
      <Field data-invalid={Boolean(model.errors.description)}>
        <FieldLabel htmlFor='onboarding-description'>
          Đôi dòng về bạn <span className='onboarding-optional'>Tùy chọn</span>
        </FieldLabel>
        <Textarea
          id='onboarding-description'
          maxLength={1000}
          rows={3}
          value={model.values.description}
          placeholder='Sở thích, một câu bạn thích, hay bất cứ điều gì về bạn…'
          onChange={(event) => model.update({ description: event.target.value })}
          disabled={model.saving}
          aria-invalid={Boolean(model.errors.description)}
          aria-describedby={model.errors.description ? 'onboarding-description-error' : undefined}
        />
        {model.errors.description && (
          <FieldError id='onboarding-description-error'>{model.errors.description}</FieldError>
        )}
      </Field>
    </FieldGroup>
  );
}
