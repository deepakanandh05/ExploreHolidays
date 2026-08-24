import React from 'react';
import { Star } from 'lucide-react';
import { cn } from '../../lib/cn';

interface RatingProps {
  value: number;
  count?: number;
  size?: number;
  showValue?: boolean;
  className?: string;
  tone?: 'dark' | 'light';
}

const Rating: React.FC<RatingProps> = ({
  value,
  count,
  size = 13,
  showValue = true,
  className,
  tone = 'dark',
}) => (
  <div className={cn('flex items-center gap-1.5', className)}>
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={size}
          className={
            i < Math.round(value)
              ? 'fill-turmeric text-turmeric'
              : tone === 'light'
                ? 'text-white/25'
                : 'text-stone'
          }
        />
      ))}
    </div>
    {showValue && (
      <span
        className={cn(
          'text-xs font-medium',
          tone === 'light' ? 'text-white/70' : 'text-slate'
        )}
      >
        {value.toFixed(1)}
        {count !== undefined && (
          <span className={tone === 'light' ? 'text-white/40' : 'text-slate/60'}>
            {' '}
            ({count})
          </span>
        )}
      </span>
    )}
  </div>
);

export default Rating;
