import React from 'react';
import { cn } from '../../lib/cn';

interface SectionHeadingProps {
  eyebrow?: string;
  /** Optional 01 / 02 index rendered before the eyebrow. */
  index?: string;
  title: React.ReactNode;
  lead?: string;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light' | 'onBrand';
  className?: string;
  action?: React.ReactNode;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  index,
  title,
  lead,
  align = 'left',
  tone = 'dark',
  className,
  action,
}) => (
  <div
    className={cn(
      'flex flex-col gap-6 md:flex-row md:items-end md:justify-between',
      align === 'center' && 'md:flex-col md:items-center',
      className
    )}
  >
    <div className={cn('max-w-2xl', align === 'center' && 'text-center')}>
      {(eyebrow || index) && (
        <p
          className={cn(
            'mb-4 flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-eyebrow',
            align === 'center' && 'justify-center',
            tone === 'onBrand' ? 'text-leaf' : 'text-accent'
          )}
        >
          <span
            aria-hidden
            className={cn(
              'h-[3px] w-6 shrink-0 rounded-full',
              tone === 'onBrand' ? 'bg-leaf/70' : 'bg-brand'
            )}
          />
          {index && (
            <span
              className={cn(
                'font-display text-sm',
                tone === 'light' || tone === 'onBrand' ? 'text-white/40' : 'text-forest/30'
              )}
            >
              {index}
            </span>
          )}
          {eyebrow}
        </p>
      )}

      <h2
        className={cn(
          'font-display text-[2rem] font-extrabold leading-[1.06] tracking-[-0.008em] sm:text-[2.5rem] lg:text-[3rem]',
          (tone === 'light' || tone === 'onBrand') && 'text-3d-light',
          tone === 'light' || tone === 'onBrand' ? 'text-white' : 'text-ink'
        )}
      >
        {title}
      </h2>

      {lead && (
        <p
          className={cn(
            'mt-4 text-[15px] leading-relaxed',
            tone === 'light' || tone === 'onBrand'
              ? 'text-white/70'
              : 'text-slate'
          )}
        >
          {lead}
        </p>
      )}
    </div>

    {action && <div className="shrink-0">{action}</div>}
  </div>
);

export default SectionHeading;
