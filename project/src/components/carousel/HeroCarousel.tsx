import React, { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { HeroSlide } from '../../data/hero';
import SmartImage from '../ui/SmartImage';
import Container from '../ui/Container';
import { useEnquiry } from '../../context/EnquiryContext';

const AUTOPLAY_MS = 7000;

const HeroCarousel: React.FC<{ slides: HeroSlide[] }> = ({ slides }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 34 });
  const [selected, setSelected] = useState(0);
  const { open } = useEnquiry();

  const onSelect = useCallback(() => {
    if (emblaApi) setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, onSelect]);

  useEffect(() => {
    if (!emblaApi) return;
    const id = setInterval(() => emblaApi.scrollNext(), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [emblaApi]);

  const slide = slides[selected];

  return (
    <section className="relative h-[88vh] min-h-[560px] w-full overflow-hidden bg-forest">
      <div ref={emblaRef} className="h-full overflow-hidden">
        <div className="flex h-full">
          {slides.map((s, i) => (
            <div key={s.quote} className="relative h-full w-full shrink-0 basis-full">
              <SmartImage
                src={s.image}
                alt={s.eyebrow}
                eager={i === 0}
                wrapperClassName="h-full w-full"
                className={i === selected ? 'animate-kenburns' : ''}
              />
              <div className="scrim-hero absolute inset-0" />
            </div>
          ))}
        </div>
      </div>

      {/* Copy sits outside the track so it can cross-fade independently */}
      <div className="pointer-events-none absolute inset-0 flex items-center">
        <Container className="w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto max-w-2xl"
            >
              <p className="mb-5 text-[11px] font-medium uppercase tracking-eyebrow text-terracotta">
                {slide.eyebrow}
              </p>

              <h1 className="text-3d-light whitespace-pre-line font-display text-[2.6rem] font-extrabold leading-[1.05] tracking-[-0.025em] text-white sm:text-6xl lg:text-[4.25rem]">
                {slide.quote}
              </h1>

              <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-white/75 sm:text-base">
                {slide.subtext}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => open()}
                  className="inline-flex items-center gap-2 rounded-sm bg-terracotta px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-terracotta-600"
                >
                  Plan my journey
                  <ArrowRight size={15} />
                </button>

                <Link
                  to={slide.ctaTo}
                  className="inline-flex items-center gap-2 rounded-sm border border-white/35 px-7 py-3.5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-forest"
                >
                  {slide.ctaLabel}
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </Container>
      </div>

      {/* Counter + progress rule, in place of dots */}
      <div className="absolute inset-x-0 bottom-0">
        <Container>
          <div className="flex items-center gap-5 pb-10">
            <span className="font-display text-sm text-white">
              {String(selected + 1).padStart(2, '0')}
            </span>

            <div className="flex flex-1 gap-2">
              {slides.map((s, i) => (
                <button
                  key={s.quote}
                  type="button"
                  onClick={() => emblaApi?.scrollTo(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className="group h-6 flex-1"
                >
                  <span className="block h-px w-full bg-white/25">
                    <span
                      className={`block h-px bg-terracotta transition-all duration-500 ${
                        i === selected ? 'w-full' : 'w-0'
                      }`}
                    />
                  </span>
                </button>
              ))}
            </div>

            <span className="font-display text-sm text-white/40">
              {String(slides.length).padStart(2, '0')}
            </span>
          </div>
        </Container>
      </div>
    </section>
  );
};

export default HeroCarousel;
