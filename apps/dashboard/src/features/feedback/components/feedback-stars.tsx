import { IconStar, IconStarFilled } from '@tabler/icons-react';

const STARS = [1, 2, 3, 4, 5] as const;

export function FeedbackStars({ rating, size = 16 }: { rating: number; size?: number }) {
  const filledCount = Math.round(Math.max(0, Math.min(5, rating)));
  return (
    <span className='feedback-stars-display' role='img' aria-label={`${rating} trên 5 sao`}>
      {STARS.map((star) =>
        star <= filledCount ? (
          <IconStarFilled key={star} size={size} className='feedback-star-filled' aria-hidden='true' />
        ) : (
          <IconStar key={star} size={size} stroke={1.6} className='feedback-star-empty' aria-hidden='true' />
        )
      )}
    </span>
  );
}
