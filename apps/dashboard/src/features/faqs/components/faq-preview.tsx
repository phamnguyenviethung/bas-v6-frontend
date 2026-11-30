import { BasicRichText } from '@bas/ui/components/basic-rich-text';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@bas/ui/components/ui/collapsible';
import { IconChevronDown } from '@tabler/icons-react';
import type { FaqItem } from '../types';
export function FaqPreview({ items, includeHidden = false }: { items: FaqItem[]; includeHidden?: boolean }) {
  const visible = includeHidden ? items : items.filter((item) => item.visible);
  return (
    <div className='faq-preview'>
      {visible.length === 0 && (
        <p className='faq-hint'>Không có câu hỏi đang hiển thị. Mục FAQ sẽ được ẩn trên website.</p>
      )}
      {visible.map((item) => (
        <Collapsible key={item.id} className='faq-preview-item'>
          <h3>
            <CollapsibleTrigger className='faq-preview-trigger'>
              <span>
                {item.question || 'Câu hỏi chưa có tiêu đề'}
                {includeHidden && !item.visible && ' · Đang ẩn'}
              </span>
              <IconChevronDown size={18} aria-hidden='true' />
            </CollapsibleTrigger>
          </h3>
          <CollapsibleContent className='faq-preview-answer'>
            <BasicRichText document={item.answer} />
          </CollapsibleContent>
        </Collapsible>
      ))}
    </div>
  );
}
