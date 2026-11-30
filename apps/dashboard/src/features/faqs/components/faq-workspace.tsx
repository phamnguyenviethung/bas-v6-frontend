import { useEffect, useRef, useState } from 'react';
import {
  IconPlus,
  IconLoader2,
  IconCheck,
  IconPencil,
  IconDeviceFloppy,
  IconEye,
  IconChevronDown
} from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@bas/ui/components/ui/card';
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from '@bas/ui/components/ui/collapsible';
import { Alert, AlertDescription } from '@bas/ui/components/ui/alert';
import { Skeleton } from '@bas/ui/components/ui/skeleton';
import { formatDateTime } from '@bas/utils';
import { FaqQuestionList } from './faq-question-list';
import { FaqEditPanel } from './faq-edit-panel';
import { FaqPreview } from './faq-preview';
import { FaqConfirmation } from './faq-confirmation';
import type { FaqsModel } from '../types';

export function FaqWorkspace({ model }: { model: FaqsModel }) {
  const [cancelOpen, setCancelOpen] = useState(false);
  const [replaceOpen, setReplaceOpen] = useState(false);
  const [useLatestOpen, setUseLatestOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const editorPanel = useRef<HTMLDivElement>(null);
  const disabled = model.saving || model.loading;
  useEffect(() => {
    if (!model.focusRequest.id) return;
    const frame = requestAnimationFrame(() => {
      const panel = editorPanel.current;
      if (!panel) return;
      const target = model.focusRequest.invalid
        ? panel.querySelector<HTMLElement>('[aria-invalid="true"]')
        : panel.querySelector<HTMLElement>('#faq-question');
      if (window.matchMedia('(max-width: 1000px)').matches || model.focusRequest.invalid) {
        panel.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
      target?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [model.focusRequest]);
  return (
    <>
      <div className='page-heading faq-page-heading'>
        <div>
          <h1>Câu hỏi thường gặp</h1>
          <p>Quản lý nội dung hiển thị trên Confessions.</p>
        </div>
        <Button
          variant='outline'
          onClick={model.add}
          disabled={disabled || Boolean(model.error && !model.items.length)}
        >
          <IconPlus data-icon='inline-start' aria-hidden='true' />
          Thêm câu hỏi
        </Button>
      </div>
      <div className='faq-action-bar' data-dirty={model.dirty} aria-label='Lưu nội dung FAQ'>
        <div className='faq-save-status' role='status'>
          <span className='faq-status-icon' aria-hidden='true'>
            {model.saving ? <IconLoader2 className='spin' /> : model.dirty ? <IconPencil /> : <IconCheck />}
          </span>
          <div>
            <p>
              {model.loading
                ? 'Đang tải nội dung…'
                : model.saving
                  ? 'Đang lưu thay đổi…'
                  : model.dirty
                    ? 'Có thay đổi chưa lưu'
                    : 'Đã lưu tất cả thay đổi'}
            </p>
            <span className='faq-save-hint'>
              {model.dirty
                ? 'Lưu để cập nhật lên Confessions.'
                : model.updatedAt
                  ? `Cập nhật ${formatDateTime(model.updatedAt)}`
                  : 'Nội dung được lưu chung cho toàn bộ danh sách.'}
            </span>
          </div>
        </div>
        <div className='faq-save-actions'>
          <Button variant='ghost' disabled={disabled || !model.dirty} onClick={() => setCancelOpen(true)}>
            Hủy thay đổi
          </Button>
          <Button
            disabled={disabled || !model.dirty || model.conflict}
            onClick={model.save}
            title='Lưu thay đổi (Ctrl/⌘ + S)'
          >
            {model.saving ? (
              <IconLoader2 className='spin' aria-hidden='true' />
            ) : (
              <IconDeviceFloppy aria-hidden='true' />
            )}
            Lưu thay đổi
          </Button>
        </div>
      </div>
      {model.error && (
        <Alert variant='destructive' className='faq-error'>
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
            <FaqQuestionList model={model} />
            <div className='faq-detail-panel' ref={editorPanel}>
              <FaqEditPanel model={model} />
              <Collapsible open={previewOpen} onOpenChange={setPreviewOpen}>
                <Card className='faq-preview-panel'>
                  <CardHeader>
                    <CardTitle>
                      <CollapsibleTrigger className='faq-preview-toggle'>
                        <span>
                          <IconEye aria-hidden='true' />
                          Xem trước
                        </span>
                        <IconChevronDown aria-hidden='true' />
                      </CollapsibleTrigger>
                    </CardTitle>
                    <CardDescription>
                      {model.visibleCount} câu hỏi sẽ hiển thị, theo thứ tự trong danh sách.
                    </CardDescription>
                  </CardHeader>
                  <CollapsibleContent>
                    <CardContent>
                      <FaqPreview items={model.items} />
                    </CardContent>
                  </CollapsibleContent>
                </Card>
              </Collapsible>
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
