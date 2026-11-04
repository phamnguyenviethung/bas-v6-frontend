import { IconFlowerFilled, IconNotebook, IconStarFilled } from '@tabler/icons-react';

export function ConfessionsHero() {
  return (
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
  );
}
