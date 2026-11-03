import { useState } from 'react';
import {
  IconChevronDown,
  IconFlowerFilled,
  IconMessageQuestion,
  IconNotebook,
  IconPaperclip,
  IconStarFilled
} from '@tabler/icons-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@bas/ui/components/ui/collapsible';
import { createFileRoute } from '@tanstack/react-router';
import { SiteHeader, SiteFooter } from '../components/site-chrome';
import { ConfessionForm } from '../components/confession-form';

const faqs = [
  {
    question: 'Có cần đăng nhập không?',
    answer: 'Không. Bạn có thể gửi confession và xem lại trên cùng trình duyệt mà không cần tài khoản.'
  },
  {
    question: 'Ai biết mình là người gửi?',
    answer:
      'Tên người gửi không hiển thị với cộng đồng. Hệ thống ghi nhận một số dữ liệu kỹ thuật để giới hạn lượt gửi và xử lý lạm dụng. Không đưa thông tin cá nhân của bạn hoặc người khác vào nội dung.'
  },
  {
    question: 'Có thể đính kèm những loại tệp nào?',
    answer: 'Tối đa 10 ảnh hoặc video mỗi bài. Ảnh tối đa 10 MB; video tối đa 100 MB và dài không quá 60 giây.'
  },
  {
    question: 'Xem lại confession đã gửi ở đâu?',
    answer:
      'Mở “Của tôi” trên cùng trình duyệt đã dùng để gửi. Việc nhận diện sử dụng FingerprintJS; thay đổi trình duyệt, thiết bị hoặc cấu hình nhận diện có thể làm thay đổi danh sách.'
  },
  {
    question: 'Có giới hạn khi gửi không?',
    answer:
      'Nội dung cần ít nhất 100 ký tự, không có giới hạn số ký tự tối đa. Mỗi người được gửi tối đa 5 bài trong 10 phút. Hãy viết với sự tôn trọng và tránh tiết lộ thông tin cá nhân.'
  }
];

export const Route = createFileRoute('/')({ component: ConfessionHome });

function ConfessionHome() {
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);
  return (
    <div id='top' className='confessions-page'>
      <a className='skip-link' href='#confession-content'>
        Đến form gửi confession
      </a>
      <SiteHeader />
      <main>
        <section className='confessions-hero' aria-labelledby='page-heading'>
          <div className='hero-sticker hero-notebook' aria-hidden='true'>
            <IconNotebook stroke={1.6} />
          </div>
          <div className='hero-sticker hero-flower' aria-hidden='true'>
            <IconFlowerFilled />
          </div>
          <div className='hero-sticker hero-star' aria-hidden='true'>
            <IconStarFilled />
          </div>
          <div className='hero-copy'>
            <h1 id='page-heading'>
              Chuyện của bạn,
              <br />
              <span className='hero-accent'>cứ kể ở đây.</span>
            </h1>
            <p>
              Gửi confession ẩn danh, đính kèm ảnh hoặc video. <br className='hero-break' />
              Xem lại những điều đã viết trong “Của tôi”.
            </p>
          </div>
        </section>
        <section id='share' className='share-section' aria-label='Gửi confession'>
          <div className='composer-area'>
            <ConfessionForm />
          </div>
        </section>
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
      </main>
      <SiteFooter />
    </div>
  );
}
