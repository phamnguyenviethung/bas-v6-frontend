import type { CSSProperties } from 'react';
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
    <section
      id='faq'
      ref={model.sectionRef}
      className='faq-section'
      aria-labelledby='faq-heading'
      data-reveal={model.revealState === 'idle' ? undefined : model.revealState}
      data-has-open={model.hasOpenQuestion ? 'true' : undefined}
    >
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
          {model.items.map(({ id, question, answer }, index) => {
            const isOpen = model.openQuestion === id;
            return (
              <Collapsible
                key={id}
                open={isOpen}
                onOpenChange={(open) => model.setOpenQuestion(open ? id : null)}
                className='faq-item'
                style={{ '--faq-stagger': `${Math.min(index, 5) * 48}ms` } as CSSProperties}
              >
                <h3>
                  <CollapsibleTrigger className='faq-trigger' disabled={!model.ready}>
                    <span className='faq-question-text'>{question}</span>
                    <span className='faq-chevron' aria-hidden='true'>
                      <IconChevronDown size={17} stroke={1.8} />
                    </span>
                  </CollapsibleTrigger>
                </h3>
                <CollapsibleContent forceMount className='faq-answer'>
                  <div className='faq-answer-inner' inert={!isOpen || undefined} aria-hidden={!isOpen || undefined}>
                    <div className='faq-answer-body'>
                      <BasicRichText document={answer} />
                    </div>
                  </div>
                </CollapsibleContent>
              </Collapsible>
            );
          })}
        </div>
      )}
    </section>
  );
}
