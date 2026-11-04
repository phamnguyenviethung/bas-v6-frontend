import { useRef } from 'react';
import { IconCheck, IconPhotoPlus, IconRefresh } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@bas/ui/components/ui/tabs';
import { Skeleton } from '@bas/ui/components/ui/skeleton';
import { avatarStyles } from '@/shared/config/avatar-catalog';
import { AvatarStylePicker } from './avatar-style-picker';
import { Field, FieldGroup, FieldLabel } from '@bas/ui/components/field';
import type { OnboardingModel } from '../types';
export function AvatarStep({ model }: { model: OnboardingModel }) {
  const picker = useRef<HTMLInputElement>(null);
  const credit = avatarStyles.find((item) => item.value === model.style)!;
  return (
    <div className='onboarding-avatar-step'>
      <Tabs value={model.avatarTab} onValueChange={model.setAvatarTab}>
        <TabsList aria-label='Nguồn ảnh đại diện'>
          <TabsTrigger value='library'>Thư viện avatar</TabsTrigger>
          <TabsTrigger value='upload'>Tải ảnh lên</TabsTrigger>
        </TabsList>
        <TabsContent value='library'>
          <div className='onboarding-avatar-controls'>
            <AvatarStylePicker value={model.style} onChange={model.setStyle} disabled={model.saving} />
            <Button
              variant='ghost'
              size='icon'
              onClick={model.shuffle}
              type='button'
              aria-label='Thêm gợi ý avatar'
              title='Thêm gợi ý avatar'
            >
              <IconRefresh aria-hidden='true' />
            </Button>
          </div>
          <div className='onboarding-avatar-grid' role='group' aria-label='Chọn avatar'>
            {model.avatarsLoading &&
              Array.from({ length: 12 }, (_, index) => (
                <Skeleton className='onboarding-avatar-placeholder' key={index} />
              ))}
            {model.avatars.map((avatar, index) => {
              const selected =
                model.values.avatar.kind === 'dicebear' &&
                model.values.avatar.seed === avatar.seed &&
                model.values.avatar.style === model.style;
              return (
                <Button
                  key={avatar.seed}
                  type='button'
                  variant='outline'
                  className='onboarding-avatar-choice'
                  aria-label={`Chọn avatar ${index + 1}`}
                  aria-pressed={selected}
                  data-selected={selected || undefined}
                  onClick={() => model.selectAvatar(avatar.seed)}
                  disabled={model.saving}
                >
                  <img src={avatar.url} alt='' width={80} height={80} loading='lazy' />
                  {selected && (
                    <span className='onboarding-avatar-check'>
                      <IconCheck aria-hidden='true' />
                    </span>
                  )}
                </Button>
              );
            })}
          </div>
          {model.avatarsError && (
            <div className='inline-error' role='alert'>
              {model.avatarsError}{' '}
              <Button type='button' variant='ghost' onClick={model.retryAvatars}>
                Thử lại
              </Button>
            </div>
          )}
          <details className='avatar-credits'>
            <summary>Thông tin hình minh họa</summary>
            <p>
              {credit.author !== 'DiceBear' && <span>{credit.author} · </span>}
              <a href={credit.source} target='_blank' rel='noreferrer'>
                Bản gốc
              </a>{' '}
              ·{' '}
              <a href={credit.licenseUrl} target='_blank' rel='noreferrer'>
                {credit.license}
              </a>
            </p>
          </details>
        </TabsContent>
        <TabsContent value='upload'>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor='onboarding-avatar-file' className='sr-only'>
                Tải ảnh đại diện
              </FieldLabel>
              <input
                ref={picker}
                id='onboarding-avatar-file'
                className='sr-only'
                type='file'
                accept='image/jpeg,image/png,image/webp'
                onChange={(event) => {
                  model.selectFile(event.target.files?.[0]);
                  event.target.value = '';
                }}
                disabled={model.saving}
                tabIndex={-1}
              />
              <div className='onboarding-upload-area'>
                <span className='onboarding-upload-icon'>
                  <IconPhotoPlus aria-hidden='true' />
                </span>
                <strong>Chọn một tấm ảnh của bạn</strong>
                <p>JPG, PNG hoặc WebP · Tối đa 5 MB</p>
                <Button variant='outline' type='button' onClick={() => picker.current?.click()} disabled={model.saving}>
                  {model.values.avatar.kind === 'upload' ? 'Đổi ảnh' : 'Chọn ảnh từ thiết bị'}
                </Button>
                {model.values.avatar.kind === 'upload' && (
                  <span className='onboarding-upload-name'>{model.values.avatar.file.name}</span>
                )}
              </div>
            </Field>
          </FieldGroup>
        </TabsContent>
      </Tabs>
      {model.fileError && (
        <p className='inline-error' role='alert'>
          {model.fileError}
        </p>
      )}
    </div>
  );
}
