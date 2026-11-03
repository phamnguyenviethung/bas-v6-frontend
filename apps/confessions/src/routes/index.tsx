import { useState, type FormEvent } from 'react';
import { basV6Api } from '@bas/api';
import {
  IconCheck,
  IconHeartHandshake,
  IconLock,
  IconMessageCircle,
  IconSend,
  IconShieldCheck,
} from '@tabler/icons-react';
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '@bas/ui/components/field';
import { Button } from '@bas/ui/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@bas/ui/components/ui/card';
import { Textarea } from '@bas/ui/components/ui/textarea';
import { createFileRoute } from '@tanstack/react-router';

const MIN_CONTENT_LENGTH = 100;
const MAX_CONTENT_LENGTH = 5000;

export const Route = createFileRoute('/')({ component: ConfessionHome });

function ConfessionHome() {
  const [content, setContent] = useState('');
  const [sent, setSent] = useState(false);
  const createConfession = basV6Api.usePostApiConfessions({
    mutation: {
      onSuccess: () => {
        setContent('');
        setSent(true);
      },
    },
  });

  const trimmedLength = content.trim().length;
  const validLength = trimmedLength >= MIN_CONTENT_LENGTH && trimmedLength <= MAX_CONTENT_LENGTH;
  const tooShort = content.length > 0 && trimmedLength < MIN_CONTENT_LENGTH;
  const tooLong = trimmedLength > MAX_CONTENT_LENGTH;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validLength || createConfession.isPending) return;
    setSent(false);
    createConfession.mutate({ data: { content: content.trim() } });
  }

  return (
    <div className="bg-background text-foreground min-h-dvh">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label="BAS Confessions">
          <span className="bg-primary text-primary-foreground grid size-10 place-items-center rounded-xl">
            <IconMessageCircle aria-hidden="true" />
          </span>
          <span className="font-semibold tracking-tight">BAS Confessions</span>
        </a>
        <a href="#guidelines" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
          Nguyên tắc cộng đồng
        </a>
      </header>

      <main id="top" className="mx-auto grid w-full max-w-7xl gap-10 px-5 pb-16 pt-8 sm:px-8 md:grid-cols-[0.9fr_1.1fr] md:items-start md:gap-16 md:pt-16">
        <section className="flex flex-col gap-6 md:sticky md:top-12">
          <p className="text-primary flex items-center gap-2 text-sm font-medium tracking-wide uppercase">
            <IconHeartHandshake aria-hidden="true" />
            Một góc để sẻ chia
          </p>
          <h1 className="max-w-xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Có điều gì bạn muốn nói ra?
          </h1>
          <p className="text-muted-foreground max-w-lg text-base leading-7 sm:text-lg">
            Viết điều đang ở trong lòng. Bạn không cần ghi tên hay tạo tài khoản để gửi confession.
          </p>

          <Card id="guidelines" className="mt-2 border-primary/15 bg-primary/[0.035] shadow-none">
            <CardHeader className="flex-row items-start gap-3">
              <span className="text-primary mt-0.5">
                <IconShieldCheck aria-hidden="true" size={20} />
              </span>
              <div className="flex flex-col gap-1">
                <CardTitle className="text-sm">Gửi một cách an toàn</CardTitle>
                <CardDescription className="leading-relaxed">
                  Không nhập tên, số điện thoại, địa chỉ hay thông tin riêng tư của bạn hoặc người khác.
                </CardDescription>
              </div>
            </CardHeader>
          </Card>
        </section>

        <Card className="w-full rounded-2xl shadow-sm">
          {sent ? (
            <CardContent className="flex min-h-96 flex-col items-center justify-center gap-5 px-6 py-12 text-center sm:px-10">
              <span className="bg-primary/10 text-primary grid size-16 place-items-center rounded-full">
                <IconCheck aria-hidden="true" size={30} />
              </span>
              <div className="flex max-w-md flex-col gap-2">
                <CardTitle className="text-2xl">Lời nhắn đã được gửi</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  Cảm ơn bạn đã chia sẻ. Nội dung của bạn đã được đăng lên cộng đồng dưới dạng ẩn danh.
                </CardDescription>
              </div>
              <Button
                variant="outline"
                onClick={() => {
                  setSent(false);
                  createConfession.reset();
                }}
              >
                Viết confession khác
              </Button>
            </CardContent>
          ) : (
            <>
              <CardHeader className="gap-2 border-b pb-5">
                <CardTitle className="text-xl sm:text-2xl">Viết confession</CardTitle>
                <CardDescription className="leading-relaxed">
                  Nội dung sẽ được chia sẻ công khai sau khi gửi. Viết với sự tôn trọng và không tiết lộ thông tin cá nhân.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <form className="flex flex-col gap-6" onSubmit={submit}>
                  <FieldGroup>
                    <Field data-invalid={tooShort || tooLong || undefined}>
                      <FieldLabel htmlFor="confession-content">Điều bạn muốn chia sẻ</FieldLabel>
                      <Textarea
                        id="confession-content"
                        name="content"
                        autoComplete="off"
                        placeholder="Hãy viết bằng lời của bạn..."
                        value={content}
                        onChange={(event) => {
                          setContent(event.target.value);
                          createConfession.reset();
                        }}
                        minLength={MIN_CONTENT_LENGTH}
                        maxLength={MAX_CONTENT_LENGTH}
                        rows={8}
                        aria-invalid={tooShort || tooLong}
                        aria-describedby="confession-help confession-count"
                        required
                      />
                      <div className="flex items-start justify-between gap-4">
                        <FieldDescription id="confession-help">
                          Tối thiểu {MIN_CONTENT_LENGTH} ký tự, tối đa {MAX_CONTENT_LENGTH.toLocaleString('vi-VN')} ký tự.
                        </FieldDescription>
                        <span
                          id="confession-count"
                          className={`shrink-0 text-xs tabular-nums ${tooLong ? 'text-destructive' : 'text-muted-foreground'}`}
                          aria-live="polite"
                        >
                          {trimmedLength.toLocaleString('vi-VN')} / {MAX_CONTENT_LENGTH.toLocaleString('vi-VN')}
                        </span>
                      </div>
                      {tooShort && <FieldError>Cần viết thêm {MIN_CONTENT_LENGTH - trimmedLength} ký tự nữa.</FieldError>}
                      {tooLong && <FieldError>Nội dung vượt quá giới hạn {MAX_CONTENT_LENGTH.toLocaleString('vi-VN')} ký tự.</FieldError>}
                    </Field>
                  </FieldGroup>

                  {createConfession.isError && (
                    <p role="alert" className="text-destructive text-sm leading-relaxed">
                      {getErrorMessage(createConfession.error)}
                    </p>
                  )}

                  <div className="flex flex-col gap-3 border-t pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-muted-foreground flex items-center gap-2 text-xs">
                      <IconLock aria-hidden="true" />
                      Không hiển thị tên người gửi
                    </p>
                    <Button type="submit" size="lg" disabled={!validLength || createConfession.isPending}>
                      {createConfession.isPending ? 'Đang gửi...' : 'Gửi confession'}
                      {!createConfession.isPending && <IconSend data-icon="inline-end" aria-hidden="true" />}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </>
          )}
        </Card>
      </main>

      <footer className="border-border border-t px-5 py-5 text-center text-xs text-muted-foreground">
        Chia sẻ tử tế. Bảo vệ sự riêng tư của bạn và cộng đồng.
      </footer>
    </div>
  );
}

function getErrorMessage(error: unknown): string {
  if (error && typeof error === 'object' && 'response' in error) {
    const response = error.response;
    if (response && typeof response === 'object') {
      if ('status' in response && response.status === 429) {
        return 'Bạn vừa gửi confession gần đây. Hãy đợi một chút rồi thử lại.';
      }
      if ('data' in response) {
        const data = response.data;
        if (data && typeof data === 'object' && 'message' in data && typeof data.message === 'string') {
          return data.message;
        }
      }
    }
  }
  return 'Chưa gửi được confession. Vui lòng kiểm tra kết nối rồi thử lại.';
}
