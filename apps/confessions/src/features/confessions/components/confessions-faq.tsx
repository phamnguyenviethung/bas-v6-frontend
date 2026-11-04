import { IconChevronDown, IconMessageQuestion, IconPaperclip } from '@tabler/icons-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@bas/ui/components/ui/collapsible';
import { faqs } from '../constants';
import { useConfessionsFaq } from '../hooks/use-confessions-faq';

export function ConfessionsFaq() {
  const { openQuestion, setOpenQuestion } = useConfessionsFaq();
  return (
    <section id='faq' className='faq-section' aria-labelledby='faq-heading'>
      <div className='faq-decoration' aria-hidden='true'>
        <IconMessageQuestion className='faq-question-doodle' stroke={1.5} />
        <IconPaperclip className='faq-clip-doodle' stroke={1.5} />
      </div>
      <h2 id='faq-heading'>Câu hỏi thường gặp</h2>
      <div className='faq-list'>
        {faqs.map(({ question, answer }, index) => (
          <Collapsible
            key={question}
            open={openQuestion === index}
            onOpenChange={(open) => setOpenQuestion(open ? index : null)}
            className='faq-item'
          >
            <h3>
              <CollapsibleTrigger className='faq-trigger'>
                <span>{question}</span>
                <IconChevronDown size={18} stroke={1.7} aria-hidden='true' />
              </CollapsibleTrigger>
            </h3>
            <CollapsibleContent className='faq-answer'>
              <p>{answer}</p>
            </CollapsibleContent>
          </Collapsible>
        ))}
      </div>
    </section>
  );
}
