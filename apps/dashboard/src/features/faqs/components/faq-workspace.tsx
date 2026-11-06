import { useState } from 'react';
import { IconArrowDown, IconArrowUp, IconPlus, IconTrash, IconLoader2 } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@bas/ui/components/ui/card';
import { Input } from '@bas/ui/components/ui/input';
import { Switch } from '@bas/ui/components/ui/switch';
import { Badge } from '@bas/ui/components/ui/badge';
import { Alert, AlertDescription } from '@bas/ui/components/ui/alert';
import { Skeleton } from '@bas/ui/components/ui/skeleton';
import { formatDateTime } from '@bas/utils';
import { FaqEditor } from './faq-editor';
import { FaqPreview } from './faq-preview';
import { FaqConfirmation } from './faq-confirmation';
import type { FaqsModel } from '../types';

export function FaqWorkspace({ model }: { model: FaqsModel }) {
  const [cancelOpen, setCancelOpen] = useState(false);
  const [replaceOpen, setReplaceOpen] = useState(false);
  const [useLatestOpen, setUseLatestOpen] = useState(false);
  const item = model.selected;
  const disabled = model.saving || model.loading;
  const questionError = item && model.fieldErrors[`${item.id}:question`];
  const answerError = item && model.fieldErrors[`${item.id}:answer`];
  return (
    <>
      <div className='page-heading faq-page-heading'>
        <div>
          <h1>Câu hỏi thường gặp</h1>
          <p>Soạn câu trả lời rõ ràng, giúp mọi người chia sẻ dễ dàng hơn.</p>
        </div>
        <Button onClick={model.add} disabled={disabled || Boolean(model.error && !model.items.length)}>
          <IconPlus aria-hidden='true' />
          Thêm câu hỏi
        </Button>
      </div>
      {model.notice && (
        <Alert role='status'>
          <AlertDescription>{model.notice}</AlertDescription>
        </Alert>
      )}
      {model.error && (
        <Alert variant='destructive'>
          <AlertDescription>
            {model.error}{' '}
            {model.conflict ? (
              <Button variant='outline' disabled={model.comparing || model.saving} onClick={model.loadLatest}>
                {model.comparing ? 'Đang tải…' : 'Tải bản mới để so sánh'}
              </Button>
            ) : (
              <Button variant='outline' disabled={disabled} onClick={model.retry}>
                Thử tải lại
              </Button>
            )}
          </AlertDescription>
        </Alert>
      )}
      {model.loading ? (
        <Skeleton className='h-96 w-full' />
      ) : (
        <>
          <div className='faq-workspace'>
            <Card className='faq-list-panel'>
              <CardHeader>
                <CardTitle>Danh sách FAQ</CardTitle>
                <CardDescription>
                  {model.items.length} câu hỏi · {model.items.filter((entry) => entry.visible).length} đang hiển thị
                </CardDescription>
              </CardHeader>
              <CardContent>
                {!model.items.length && <p className='faq-hint'>Chưa có câu hỏi. Thêm câu hỏi đầu tiên để bắt đầu.</p>}
                <ol className='faq-admin-list'>
                  {model.items.map((entry, index) => (
                    <li key={entry.id} data-selected={entry.id === item?.id}>
                      <button
                        type='button'
                        className='faq-select'
                        disabled={model.saving}
                        onClick={() => model.select(entry.id)}
                        aria-current={entry.id === item?.id ? 'true' : undefined}
                      >
                        <span className='faq-number'>{index + 1}</span>
                        <span className='faq-list-label'>
                          <span>{entry.question || 'Câu hỏi mới'}</span>
                          <Badge variant='outline'>{entry.visible ? 'Hiển thị' : 'Đang ẩn'}</Badge>
                          {(model.fieldErrors[`${entry.id}:question`] || model.fieldErrors[`${entry.id}:answer`]) && (
                            <span className='faq-field-error'>Cần bổ sung nội dung</span>
                          )}
                        </span>
                      </button>
                      <div className='faq-item-actions'>
                        <Button
                          variant='ghost'
                          size='icon'
                          disabled={model.saving || index === 0}
                          onClick={() => model.move(entry.id, -1)}
                          aria-label={`Đưa câu hỏi ${index + 1} lên`}
                        >
                          <IconArrowUp aria-hidden='true' />
                        </Button>
                        <Button
                          variant='ghost'
                          size='icon'
                          disabled={model.saving || index === model.items.length - 1}
                          onClick={() => model.move(entry.id, 1)}
                          aria-label={`Đưa câu hỏi ${index + 1} xuống`}
                        >
                          <IconArrowDown aria-hidden='true' />
                        </Button>
                        <Button
                          variant='ghost'
                          size='icon'
                          disabled={model.saving}
                          onClick={() => model.askDelete(entry.id)}
                          aria-label={`Xóa câu hỏi ${index + 1}`}
                        >
                          <IconTrash aria-hidden='true' />
                        </Button>
                      </div>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>
            <div className='faq-detail-panel'>
              {item && (
                <Card>
                  <CardHeader>
                    <CardTitle>Chỉnh sửa câu hỏi</CardTitle>
                    <CardDescription>Thay đổi chỉ áp dụng lên website khi bạn lưu.</CardDescription>
                  </CardHeader>
                  <CardContent className='faq-form'>
                    <div>
                      <label htmlFor='faq-question'>Câu hỏi</label>
                      <Input
                        id='faq-question'
                        value={item.question}
                        disabled={disabled}
                        onChange={(event) => model.change({ ...item, question: event.target.value })}
                        aria-invalid={Boolean(questionError)}
                        aria-describedby={questionError ? 'faq-question-error' : undefined}
                        placeholder='Bạn muốn giải đáp điều gì?'
                      />
                      {questionError && (
                        <p id='faq-question-error' className='faq-field-error' role='alert'>
                          {questionError}
                        </p>
                      )}
                    </div>
                    <div>
                      <label id='faq-answer-label' htmlFor='faq-answer'>
                        Câu trả lời
                      </label>
                      <FaqEditor
                        key={item.id}
                        id='faq-answer'
                        value={item.answer}
                        disabled={disabled}
                        error={answerError}
                        onChange={(answer) => model.change({ ...item, answer })}
                      />
                      <p id='faq-answer-hint' className='faq-hint'>
                        Chọn đoạn chữ để in đậm, in nghiêng hoặc đổi màu. Enter để tạo đoạn mới.
                      </p>
                      {answerError && (
                        <p id='faq-answer-error' className='faq-field-error' role='alert'>
                          {answerError}
                        </p>
                      )}
                    </div>
                    <div className='faq-visibility'>
                      <div>
                        <label htmlFor='faq-visible'>Hiển thị trên Confessions</label>
                        <p className='faq-hint'>Có thể ẩn câu hỏi mà vẫn giữ nội dung để dùng lại.</p>
                      </div>
                      <Switch
                        id='faq-visible'
                        checked={item.visible}
                        disabled={disabled}
                        onCheckedChange={(visible) => model.change({ ...item, visible })}
                      />
                    </div>
                  </CardContent>
                </Card>
              )}
              <Card>
                <CardHeader>
                  <CardTitle>Xem trước</CardTitle>
                  <CardDescription>Các câu hỏi đang hiển thị, theo thứ tự đã chọn.</CardDescription>
                </CardHeader>
                <CardContent>
                  <FaqPreview items={model.items} />
                </CardContent>
              </Card>
            </div>
          </div>
          {model.comparison && (
            <Card className='faq-comparison'>
              <CardHeader>
                <CardTitle>Bản mới nhất trên server</CardTitle>
                <CardDescription>
                  Cập nhật {formatDateTime(model.comparison.updatedAt)}. Bản đang soạn của bạn vẫn giữ ở phía trên.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FaqPreview items={model.comparison.items} includeHidden />
                <div className='faq-comparison-actions'>
                  <Button variant='outline' disabled={model.saving} onClick={() => setUseLatestOpen(true)}>
                    Bỏ bản đang soạn, dùng bản mới
                  </Button>
                  <Button disabled={model.saving} onClick={() => setReplaceOpen(true)}>
                    Lưu bản đang soạn thay thế
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
          <div className='faq-save-bar'>
            <div>
              <p>{model.dirty ? 'Có thay đổi chưa lưu.' : 'Đang dùng nội dung đã lưu.'}</p>
              {model.updatedAt && <p className='faq-hint'>Cập nhật {formatDateTime(model.updatedAt)}</p>}
            </div>
            <div className='faq-save-actions'>
              <Button variant='outline' disabled={disabled || !model.dirty} onClick={() => setCancelOpen(true)}>
                Hủy thay đổi
              </Button>
              <Button disabled={disabled || !model.dirty || model.conflict} onClick={model.save}>
                {model.saving && <IconLoader2 className='spin' aria-hidden='true' />}Lưu thay đổi
              </Button>
            </div>
          </div>
        </>
      )}
      <FaqConfirmation
        open={Boolean(model.deleting)}
        title='Xóa câu hỏi này?'
        description={`“${model.deleting?.question || 'Câu hỏi mới'}” sẽ được bỏ khỏi danh sách. Bấm Lưu thay đổi để áp dụng.`}
        action='Xóa câu hỏi'
        onCancel={model.cancelDelete}
        onConfirm={model.confirmDelete}
      />
      <FaqConfirmation
        open={cancelOpen}
        title='Hủy các thay đổi chưa lưu?'
        description='Nội dung sẽ trở về bản đã lưu gần nhất.'
        action='Hủy thay đổi'
        onCancel={() => setCancelOpen(false)}
        onConfirm={() => {
          model.reset();
          setCancelOpen(false);
        }}
      />
      <FaqConfirmation
        open={model.blocked}
        title='Rời trang khi chưa lưu?'
        description={
          model.saving
            ? 'Nội dung đang được lưu. Đợi hoàn tất để kiểm tra kết quả trước khi rời trang.'
            : 'Các thay đổi đang soạn sẽ mất nếu bạn rời trang.'
        }
        action='Rời trang'
        disabled={model.saving}
        onCancel={model.stay}
        onConfirm={model.leave}
      />
      <FaqConfirmation
        open={replaceOpen}
        title='Thay thế bản trên server?'
        description='Toàn bộ danh sách trên server sẽ được thay bằng bản bạn đang soạn, kể cả thứ tự và trạng thái hiển thị.'
        action='Lưu thay thế'
        onCancel={() => setReplaceOpen(false)}
        onConfirm={() => {
          model.replaceLatest();
          setReplaceOpen(false);
        }}
      />
      <FaqConfirmation
        open={useLatestOpen}
        title='Dùng bản mới nhất?'
        description='Bản đang soạn sẽ bị bỏ. Bạn có thể tiếp tục chỉnh sửa từ bản mới vừa tải.'
        action='Dùng bản mới'
        onCancel={() => setUseLatestOpen(false)}
        onConfirm={() => {
          model.useLatest();
          setUseLatestOpen(false);
        }}
      />
    </>
  );
}
