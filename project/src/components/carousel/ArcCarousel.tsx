import React, { useCallback, useEffect, useRef, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MapPin, Quote } from 'lucide-react';
import type { Testimonial } from '../../types';
import SmartImage from '../ui/SmartImage';
import Rating from '../ui/Rating';
import { cn } from '../../lib/cn';

/** Degrees the outermost card is tilted by. */
const MAX_ROTATION = 9;
/** Pixels the centre of the band is pushed below its ends. */
const ARC_DEPTH = 46;

const SLIDE_BASIS =
  'min-w-0 shrink-0 basis-[78%] will-change-transform sm:basis-[52%] lg:basis-[32%] xl:basis-[26%]';

/**
 * The band is bent, not flat: each card is rotated in proportion to how far it
 * sits from the middle, and the middle is pushed down so the row reads as the
 * near edge of a wheel turning past you.
 *
 * Offsets are measured off real geometry on every scroll frame rather than
 * derived from Embla's scroll position — with a looping carousel the engine
 * reorders slides underneath you, so index-based maths puts the tilt on the
 * wrong card the moment it wraps.
 */
const ArcCarousel: React.FC<{ testimonials: Testimonial[] }> = ({
  testimonials,
}) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'center',
    loop: true,
    containScroll: false,
    startIndex: 1,
  });
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [selected, setSelected] = useState(0);

  const setRefs = useCallback(
    (node: HTMLDivElement | null) => {
      viewportRef.current = node;
      emblaRef(node);
    },
    [emblaRef]
  );

  const applyArc = useCallback(() => {
    const root = viewportRef.current;
    if (!root) return;
    const box = root.getBoundingClientRect();
    const centre = box.left + box.width / 2;
    const reach = box.width / 2;

    root.querySelectorAll<HTMLElement>('[data-arc-slide]').forEach((el) => {
      const r = el.getBoundingClientRect();
      // -1 at the left edge of the viewport, +1 at the right.
      const raw = (r.left + r.width / 2 - centre) / reach;
      const off = Math.max(-1.6, Math.min(1.6, raw));
      const lift = ARC_DEPTH * (1 - Math.min(1, off * off));
      const deg = off * MAX_ROTATION;
      el.style.transform = `translate3d(0, ${lift.toFixed(2)}px, 0) rotate(${deg.toFixed(2)}deg)`;
    });
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());

    onSelect();
    applyArc();
    emblaApi.on('select', onSelect);
    emblaApi.on('scroll', applyArc);
    emblaApi.on('reInit', applyArc);
    emblaApi.on('resize', applyArc);
    window.addEventListener('resize', applyArc);

    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('scroll', applyArc);
      emblaApi.off('reInit', applyArc);
      emblaApi.off('resize', applyArc);
      window.removeEventListener('resize', applyArc);
    };
  }, [emblaApi, applyArc]);

  return (
    /* Breaks out of the page container to run the full width of the viewport.
       The band needs that width to read as a curve rather than as a row of
       crooked cards. Every Section is `overflow-hidden`, so the 100vw box
       cannot introduce a horizontal page scrollbar. */
    <div className="relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2">
      {/* Extra vertical room so the tilted corners and the arc lift are not
          clipped by the viewport's own overflow. */}
      <div ref={setRefs} className="overflow-hidden py-14">
        <div className="flex items-end gap-5 sm:gap-6">
          {testimonials.map((t) => (
            <figure key={t.id} data-arc-slide className={SLIDE_BASIS}>
              <div className="group relative overflow-hidden rounded-lg bg-ink shadow-card-hover">
                <SmartImage
                  src={t.image}
                  alt={`${t.trip} — ${t.place}`}
                  wrapperClassName="aspect-[3/4] w-full"
                  className="transition-transform duration-700 group-hover:scale-[1.05]"
                />

                <div aria-hidden className="scrim absolute inset-0" />

                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-ink/70 px-3 py-1.5 text-[11px] font-bold uppercase tracking-eyebrow text-white backdrop-blur-sm">
                  <MapPin size={11} />
                  {t.place}
                </span>

                <figcaption className="absolute inset-x-0 bottom-0 p-5">
                  <Quote size={18} className="text-leaf" />

                  <blockquote className="mt-2.5 line-clamp-4 text-[13.5px] leading-relaxed text-white/90">
                    {t.text}
                  </blockquote>

                  <Rating value={t.rating} showValue={false} className="mt-3.5" />

                  <div className="mt-3 flex items-center gap-2.5 border-t border-white/15 pt-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-[11px] font-bold text-white">
                      {t.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[12.5px] font-semibold text-white">
                        {t.name}
                      </p>
                      <p className="truncate text-[11px] text-white/55">
                        {t.location} · {t.trip}
                      </p>
                    </div>
                  </div>
                </figcaption>
              </div>
            </figure>
          ))}

          {/* Closing card. A tenth photograph exists but there is no tenth
              review, and inventing one to fill the slot is not on the table. */}
          <figure data-arc-slide className={SLIDE_BASIS}>
            <Link
              to="/contact"
              className="group relative block overflow-hidden rounded-lg bg-ink shadow-card-hover"
            >
              <SmartImage
                src="/gallery/wp5.jpg"
                alt="A Greentree group setting off"
                wrapperClassName="aspect-[3/4] w-full"
                className="transition-transform duration-700 group-hover:scale-[1.05]"
              />
              <div aria-hidden className="absolute inset-0 bg-ink/75" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-7 text-center">
                <p className="text-[11px] font-bold uppercase tracking-eyebrow text-leaf">
                  Your turn
                </p>
                <p className="mt-3 font-display text-[1.6rem] font-bold leading-tight text-white">
                  The next one of these is yours
                </p>
                <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-2.5 text-[13px] font-semibold text-white transition-colors group-hover:bg-white group-hover:text-forest">
                  Plan my trip
                  <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          </figure>
        </div>
      </div>

      {(['prev', 'next'] as const).map((dir) => (
        <button
          key={dir}
          type="button"
          onClick={() =>
            dir === 'prev' ? emblaApi?.scrollPrev() : emblaApi?.scrollNext()
          }
          aria-label={dir === 'prev' ? 'Previous journey' : 'Next journey'}
          className={cn(
            'absolute top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full',
            'bg-white text-forest shadow-card-hover transition-colors hover:bg-brand hover:text-white',
            dir === 'prev' ? 'left-2 sm:left-5' : 'right-2 sm:right-5'
          )}
        >
          {dir === 'prev' ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
        </button>
      ))}

      <p className="mt-2 text-center font-display text-sm text-slate/60">
        {String(selected + 1).padStart(2, '0')}
        <span className="text-stone"> / </span>
        {String(testimonials.length + 1).padStart(2, '0')}
      </p>
    </div>
  );
};

export default ArcCarousel;
