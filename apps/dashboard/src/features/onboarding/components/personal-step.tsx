import { Checkbox } from '@bas/ui/components/ui/checkbox';
import { Input } from '@bas/ui/components/ui/input';
import { ToggleGroup, ToggleGroupItem } from '@bas/ui/components/ui/toggle-group';
import { Field, FieldError, FieldGroup, FieldLabel } from '@bas/ui/components/field';
import type { OnboardingModel } from '../types';
export function PersonalStep({ model }: { model: OnboardingModel }) {
  const values = model.values;
  return (
    <FieldGroup>
      <Field data-invalid={Boolean(model.errors.dob)}>
        <FieldLabel htmlFor='onboarding-dob'>Ngày sinh</FieldLabel>
        <Input
          id='onboarding-dob'
          type='date'
          autoComplete='bday'
          max={model.today}
          value={values.dobUndisclosed ? '' : values.dob}
          onChange={(event) => model.update({ dob: event.target.value })}
          disabled={values.dobUndisclosed || model.saving}
          aria-invalid={Boolean(model.errors.dob)}
          aria-describedby={model.errors.dob ? 'onboarding-dob-error' : undefined}
        />
        <label className='onboarding-private-choice' htmlFor='onboarding-dob-private'>
          <Checkbox
            id='onboarding-dob-private'
            checked={values.dobUndisclosed}
            disabled={model.saving}
            onCheckedChange={(checked) => model.update({ dobUndisclosed: checked === true })}
          />
          Không tiết lộ ngày sinh
        </label>
        {model.errors.dob && <FieldError id='onboarding-dob-error'>{model.errors.dob}</FieldError>}
      </Field>
      <Field data-invalid={Boolean(model.errors.sex)}>
        <FieldLabel id='onboarding-sex-label'>Giới tính</FieldLabel>
        <ToggleGroup
          type='single'
          variant='outline'
          value={values.sexUndisclosed ? '' : values.sex}
          aria-labelledby='onboarding-sex-label'
          aria-invalid={Boolean(model.errors.sex)}
          aria-describedby={model.errors.sex ? 'onboarding-sex-error' : undefined}
          onValueChange={(value) => {
            if (value === 'male' || value === 'female' || value === 'other') model.update({ sex: value });
          }}
          disabled={values.sexUndisclosed || model.saving}
          className='onboarding-sex-options'
        >
          <ToggleGroupItem value='male'>Nam</ToggleGroupItem>
          <ToggleGroupItem value='female'>Nữ</ToggleGroupItem>
          <ToggleGroupItem value='other'>Khác</ToggleGroupItem>
        </ToggleGroup>
        <label className='onboarding-private-choice' htmlFor='onboarding-sex-private'>
          <Checkbox
            id='onboarding-sex-private'
            checked={values.sexUndisclosed}
            disabled={model.saving}
            onCheckedChange={(checked) => model.update({ sexUndisclosed: checked === true })}
          />
          Không tiết lộ giới tính
        </label>
        {model.errors.sex && <FieldError id='onboarding-sex-error'>{model.errors.sex}</FieldError>}
      </Field>
      <p className='onboarding-privacy-hint'>
        Bạn quyết định chia sẻ những gì. Thông tin chọn không tiết lộ sẽ được để trống.
      </p>
    </FieldGroup>
  );
}
