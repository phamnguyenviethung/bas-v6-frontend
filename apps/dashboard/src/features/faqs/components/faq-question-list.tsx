import { IconChevronRight, IconSearch, IconX } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@bas/ui/components/ui/card';
import { Input } from '@bas/ui/components/ui/input';
import { Badge } from '@bas/ui/components/ui/badge';
import type { FaqsModel } from '../types';

export function FaqQuestionList({ model }: { model: FaqsModel }) {
  return (
    <Card className='faq-list-panel'>
      <CardHeader>
        <CardTitle>Danh sách câu hỏi</CardTitle>
        <CardDescription>
          {model.items.length} câu hỏi · {model.visibleCount} hiển thị
        </CardDescription>
      </CardHeader>
      <CardContent className='faq-list-content'>
        <div className='faq-search'>
          <IconSearch aria-hidden='true' />
          <label className='sr-only' htmlFor='faq-search'>
            Tìm câu hỏi
          </label>
          <Input
            id='faq-search'
            type='search'
            value={model.search}
            disabled={model.saving}
            onChange={(event) => model.setSearch(event.target.value)}
            placeholder='Tìm câu hỏi hoặc nội dung…'
          />
        </div>
        <p className='sr-only' role='status'>
          {model.filteredItems.length} câu hỏi trong danh sách
        </p>
        <ol className='faq-admin-list' aria-label='Danh sách câu hỏi'>
          {model.filteredItems.map((entry) => {
            const index = model.items.findIndex((item) => item.id === entry.id);
            const invalid = model.fieldErrors[`${entry.id}:question`] || model.fieldErrors[`${entry.id}:answer`];
            return (
              <li key={entry.id} data-selected={entry.id === model.selected?.id}>
                <button
                  type='button'
                  className='faq-select'
                  disabled={model.saving}
                  onClick={() => model.select(entry.id)}
                  aria-current={entry.id === model.selected?.id ? 'true' : undefined}
                >
                  <span className='faq-number'>{String(index + 1).padStart(2, '0')}</span>
                  <span className='faq-list-label'>
                    <span className='faq-list-question'>{entry.question || 'Câu hỏi mới'}</span>
                    <span className='faq-list-meta'>
                      <Badge variant='outline'>{entry.visible ? 'Hiển thị' : 'Đang ẩn'}</Badge>
                      {invalid && <span className='faq-field-error'>Cần bổ sung</span>}
                    </span>
                  </span>
                  <IconChevronRight className='faq-list-chevron' aria-hidden='true' />
                </button>
              </li>
            );
          })}
        </ol>
        {!model.filteredItems.length && (
          <div className='faq-list-empty'>
            <p>
              {model.search ? 'Không tìm thấy câu hỏi phù hợp.' : 'Chưa có câu hỏi. Chọn “Thêm câu hỏi” để bắt đầu.'}
            </p>
            {model.search && (
              <Button variant='ghost' onClick={() => model.setSearch('')}>
                <IconX aria-hidden='true' />
                Xóa tìm kiếm
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
