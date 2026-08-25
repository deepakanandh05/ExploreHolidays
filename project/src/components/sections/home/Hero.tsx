import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { hero } from '../../../data/hero';
import SmartImage from '../../ui/SmartImage';
import Container from '../../ui/Container';
import { useEnquiry } from '../../../context/EnquiryContext';

/**
 * Home hero: one full-bleed looping clip with the copy set over it.
 *
 * No ken-burns drift here, unlike the old slide deck — the footage already
 * moves, and a slow zoom on top of running water read as a wobble rather than
 * as motion.
 */
const Hero: React.FC = () => {
  const { open } = useEnquiry();

  return (
    <section className="relative h-[86vh] min-h-[560px] w-full overflow-hidden bg-ink">
      <SmartImage
        src={hero.image}
        alt="A forest stream in the Western Ghats"
        eager
        wrapperClassName="absolute inset-0 h-full w-full"
      />

      {/* Left-weighted, so the headline keeps its contrast while the right half
          of the frame is left alone. */}
      <div aria-hidden className="scrim-hero absolute inset-0" />

      <div className="absolute inset-0 flex items-center">
        <Container size="wide" className="w-full">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <p className="mb-5 text-[11px] font-bold uppercase tracking-eyebrow text-leaf">
              {hero.eyebrow}
            </p>

            <h1 className="text-3d-light whitespace-pre-line font-display text-[2.6rem] font-extrabold leading-[1.05] tracking-[-0.008em] text-white sm:text-6xl lg:text-[4.25rem]">
              {hero.quote}
            </h1>

            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-white/80 sm:text-base">
              {hero.subtext}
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
                to={hero.ctaTo}
                className="inline-flex items-center gap-2 rounded-sm border border-white/35 px-7 py-3.5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-forest"
              >
                {hero.ctaLabel}
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </motion.div>
        </Container>
        </div>
    </section>
  );
};

export default Hero;
