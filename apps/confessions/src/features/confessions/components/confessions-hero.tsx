import { ThemeDecoration } from '@/shared/theme/theme-decoration';

export function ConfessionsHero() {
  return (
    <section className='confessions-hero' aria-labelledby='page-heading'>
      <ThemeDecoration slot='hero' />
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
  );
}
