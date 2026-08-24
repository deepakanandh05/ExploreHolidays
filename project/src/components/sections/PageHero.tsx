import React from 'react';
import SmartImage from '../ui/SmartImage';
import Container from '../ui/Container';
import Breadcrumbs from '../ui/Breadcrumbs';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  lead?: string;
  image: string;
  /**
   * Which part of the photo survives the crop. This band is far wider than it
   * is tall, so a 3:2 source loses most of its height — point this at whatever
   * the subject actually is.
   */
  focus?: string;
  crumbs?: { label: string; to?: string }[];
}

const PageHero: React.FC<PageHeroProps> = ({
  eyebrow,
  title,
  lead,
  image,
  focus = 'object-center',
  crumbs,
}) => (
  <section className="relative overflow-hidden bg-forest">
    <SmartImage
      src={image}
      alt=""
      eager
      wrapperClassName="absolute inset-0 h-full w-full"
      className={focus}
    />
    <div className="scrim-hero absolute inset-0" />

    <Container className="relative">
      {/* Taller than it was: at the old height the crop was severe enough
          that most photos lost their horizon entirely. */}
      <div className="max-w-2xl py-28 md:py-40">
        {crumbs && (
          <div className="mb-7 [&_a]:text-white/50 [&_a:hover]:text-white [&_span]:text-white/80 [&_svg]:text-white/25">
            <Breadcrumbs items={crumbs} />
          </div>
        )}

        <p className="mb-5 text-[11px] font-medium uppercase tracking-eyebrow text-terracotta">
          {eyebrow}
        </p>

        <h1 className="text-3d-light font-display text-[2.3rem] font-extrabold leading-[1.06] tracking-[-0.025em] text-white sm:text-5xl lg:text-[3.4rem]">
          {title}
        </h1>

        {lead && (
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/70">
            {lead}
          </p>
        )}
      </div>
    </Container>
  </section>
);

export default PageHero;
