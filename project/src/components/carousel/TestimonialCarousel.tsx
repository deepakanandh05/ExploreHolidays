import React, { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import type { Testimonial } from '../../types';
import Rating from '../ui/Rating';

const TestimonialCarousel: React.FC<{ testimonials: Testimonial[] }> = ({
  testimonials,
}) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    loop: true,
  });
  const [selected, setSelected] = useState(0);

  const onSelect = useCallback(() => {
    if (emblaApi) setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <div>
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex gap-6">
          {testimonials.map((t) => (
            <figure
              key={t.id}
              className="flex min-w-0 shrink-0 basis-[86%] flex-col border border-stone bg-white p-8 md:basis-[47%] lg:basis-[38%]"
            >
              <Quote size={26} className="text-terracotta/25" />

              <blockquote className="mt-5 flex-1 font-display text-lg leading-[1.6] text-ink">
                “{t.text}”
              </blockquote>

              <Rating value={t.rating} showValue={false} className="mt-6" />

              <figcaption className="mt-5 flex items-center gap-3 border-t border-stone pt-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest-50 font-display text-sm text-forest">
                  {t.initials}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-ink">
                    {t.name}
                  </p>
                  <p className="truncate text-[12px] text-slate/70">
                    {t.location} · {t.trip}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="mt-10 flex items-center gap-6">
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={() => emblaApi?.scrollPrev()}
            aria-label="Previous review"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-stone text-forest transition-all hover:border-forest hover:bg-forest hover:text-white"
          >
            <ArrowLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => emblaApi?.scrollNext()}
            aria-label="Next review"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-stone text-forest transition-all hover:border-forest hover:bg-forest hover:text-white"
          >
            <ArrowRight size={16} />
          </button>
        </div>

        <p className="font-display text-sm text-slate/60">
          {String(selected + 1).padStart(2, '0')}
          <span className="text-stone"> / </span>
          {String(testimonials.length).padStart(2, '0')}
        </p>
      </div>
    </div>
  );
};

export default TestimonialCarousel;
