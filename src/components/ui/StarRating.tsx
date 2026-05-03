import { cn } from '@/lib/utils';

interface StarRatingProps {
  rating: number;
  max?: number;
}

export function StarRating({ rating, max = 5 }: StarRatingProps) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: max }, (_, i) => (
        <span
          key={i}
          className={cn('text-sm', i < rating ? 'text-amber-400' : 'text-chrome-600')}
        >
          ★
        </span>
      ))}
    </div>
  );
}
