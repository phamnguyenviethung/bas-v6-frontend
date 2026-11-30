import { IconArrowUp, IconArrowDown, IconTrash, IconEye, IconEyeOff } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@bas/ui/components/ui/card';
import { Input } from '@bas/ui/components/ui/input';
import { Switch } from '@bas/ui/components/ui/switch';
import { FieldGroup, Field, FieldLabel, FieldDescription, FieldError } from '@bas/ui/components/field';
import { FaqEditor } from './faq-editor';
import type { FaqsModel } from '../types';

export function FaqEditPanel({ model }: { model: FaqsModel }) {
  const item = model.selected;
  if (!item) return null;
  const questionError = model.fieldErrors[`${item.id}:question`];
  const answerError = model.fieldErrors[`${item.id}:answer`];
  return (
    <Card>
      <CardHeader>
        <div className='faq-edit-heading'>
          <div>
            <CardTitle>Chỉnh sửa câu hỏi</CardTitle>
            <CardDescription>
              Câu {model.selectedPosition + 1} / {model.items.length}
            </CardDescription>
          </div>
          <div className='faq-item-actions' aria-label='Sắp xếp và xóa câu hỏi'>
            <Button
              variant='outline'
              size='icon'
              disabled={model.saving || model.selectedPosition === 0}
              onClick={() => model.move(item.id, -1)}
              aria-label='Đưa câu hỏi lên'
              title='Đưa câu hỏi lên'
            >
              <IconArrowUp aria-hidden='true' />
            </Button>
            <Button
              variant='outline'
              size='icon'
              disabled={model.saving || model.selectedPosition === model.items.length - 1}
              onClick={() => model.move(item.id, 1)}
              aria-label='Đưa câu hỏi xuống'
              title='Đưa câu hỏi xuống'
            >
              <IconArrowDown aria-hidden='true' />
            </Button>
            <Button
              variant='ghost'
              size='icon'
              disabled={model.saving}
              onClick={() => model.askDelete(item.id)}
              aria-label='Xóa câu hỏi'
              title='Xóa câu hỏi'
            >
              <IconTrash aria-hidden='true' />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <FieldGroup className='faq-form'>
          <Field data-invalid={Boolean(questionError)} data-disabled={model.saving || undefined}>
            <FieldLabel htmlFor='faq-question'>Câu hỏi</FieldLabel>
            <Input
              id='faq-question'
              value={item.question}
              disabled={model.saving}
              onChange={(event) => model.change({ ...item, question: event.target.value })}
              aria-invalid={Boolean(questionError)}
              aria-describedby={questionError ? 'faq-question-error' : undefined}
              placeholder='Bạn muốn giải đáp điều gì?'
            />
            {questionError && <FieldError id='faq-question-error'>{questionError}</FieldError>}
          </Field>
          <Field data-invalid={Boolean(answerError)} data-disabled={model.saving || undefined}>
            <FieldLabel id='faq-answer-label' htmlFor='faq-answer'>
              Câu trả lời
            </FieldLabel>
            <FaqEditor
              key={item.id}
              id='faq-answer'
              value={item.answer}
              disabled={model.saving}
              error={answerError}
              onChange={(answer) => model.change({ ...item, answer })}
            />
            {answerError ? (
              <FieldError id='faq-answer-error'>{answerError}</FieldError>
            ) : (
              <FieldDescription id='faq-answer-hint'>
                Bôi chọn chữ để định dạng. Enter để thêm đoạn mới.
              </FieldDescription>
            )}
          </Field>
          <Field orientation='horizontal' className='faq-visibility'>
            <span className='faq-visibility-icon' aria-hidden='true'>
              {item.visible ? <IconEye /> : <IconEyeOff />}
            </span>
            <div>
              <FieldLabel htmlFor='faq-visible'>Hiển thị trên Confessions</FieldLabel>
              <FieldDescription>
                {item.visible ? 'Câu hỏi sẽ xuất hiện sau khi lưu.' : 'Đang ẩn. Nội dung vẫn được giữ lại.'}
              </FieldDescription>
            </div>
            <Switch
              id='faq-visible'
              checked={item.visible}
              disabled={model.saving}
              onCheckedChange={(visible) => model.change({ ...item, visible })}
            />
          </Field>
        </FieldGroup>
      </CardContent>
    </Card>
  );
}
