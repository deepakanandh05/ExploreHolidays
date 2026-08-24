import React, { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { cn } from '../../lib/cn';

interface CardCarouselProps {
  children: React.ReactNode[];
  /** Tailwind basis classes controlling how many cards show per viewport. */
  slideClassName?: string;
  className?: string;
  tone?: 'dark' | 'light';
}

/**
 * Multi-item drag carousel. Slides deliberately bleed past the right edge of
 * the container so it reads as draggable without needing an instruction.
 */
const CardCarousel: React.FC<CardCarouselProps> = ({
  children,
  slideClassName = 'basis-[78%] sm:basis-[45%] lg:basis-[31%]',
  className,
  tone = 'dark',
}) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    loop: false,
    dragFree: false,
    containScroll: 'trimSnaps',
  });

  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const [progress, setProgress] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
    setProgress(emblaApi.scrollProgress());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('scroll', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('scroll', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  const arrow = cn(
    'flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-200 disabled:opacity-25 disabled:pointer-events-none',
    tone === 'light'
      ? 'border-white/25 text-white hover:border-white hover:bg-white hover:text-forest'
      : 'border-stone text-forest hover:border-forest hover:bg-forest hover:text-white'
  );

  return (
    <div className={className}>
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex gap-6">
          {children.map((child, i) => (
            <div key={i} className={cn('min-w-0 shrink-0', slideClassName)}>
              {child}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 flex items-center gap-6">
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={() => emblaApi?.scrollPrev()}
            disabled={!canPrev}
            aria-label="Previous"
            className={arrow}
          >
            <ArrowLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => emblaApi?.scrollNext()}
            disabled={!canNext}
            aria-label="Next"
            className={arrow}
          >
            <ArrowRight size={16} />
          </button>
        </div>

        <div
          className={cn(
            'h-px flex-1',
            tone === 'light' ? 'bg-white/15' : 'bg-stone'
          )}
        >
          <div
            className="h-px bg-terracotta transition-[width] duration-200"
            style={{ width: `${Math.max(progress, 0.06) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default CardCarousel;
