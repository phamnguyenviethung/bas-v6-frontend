import { ThemeDecoration } from '@/shared/theme/theme-decoration';
import { IconChevronDown } from '@tabler/icons-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@bas/ui/components/ui/collapsible';
import { Button } from '@bas/ui/components/ui/button';
import { BasicRichText } from '@bas/ui/components/basic-rich-text';
import { useConfessionsFaq } from '../hooks/use-confessions-faq';

export function ConfessionsFaq() {
  const model = useConfessionsFaq();
  if (!model.unavailable && model.items.length === 0) return null;
  return (
    <section id='faq' className='faq-section' aria-labelledby='faq-heading'>
      <ThemeDecoration slot='faq' />
      <h2 id='faq-heading'>Câu hỏi thường gặp</h2>
      {model.unavailable ? (
        <div role='status' className='faq-load-error'>
          <p>Chưa tải được câu hỏi thường gặp.</p>
          <Button variant='outline' disabled={model.refreshing} onClick={model.retry}>
            {model.refreshing ? 'Đang tải…' : 'Thử lại'}
          </Button>
        </div>
      ) : (
        <div className='faq-list'>
          {model.items.map(({ id, question, answer }) => (
            <Collapsible
              key={id}
              open={model.openQuestion === id}
              onOpenChange={(open) => model.setOpenQuestion(open ? id : null)}
              className='faq-item'
            >
              <h3>
                <CollapsibleTrigger className='faq-trigger' disabled={!model.ready}>
                  <span>{question}</span>
                  <IconChevronDown size={18} stroke={1.7} aria-hidden='true' />
                </CollapsibleTrigger>
              </h3>
              <CollapsibleContent className='faq-answer'>
                <BasicRichText document={answer} />
              </CollapsibleContent>
            </Collapsible>
          ))}
        </div>
      )}
    </section>
  );
}
