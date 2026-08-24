import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import SmartImage from '../ui/SmartImage';
import Container from '../ui/Container';
import { useEnquiry } from '../../context/EnquiryContext';
import { site } from '../../data/site';

interface CtaBandProps {
  eyebrow?: string;
  title?: string;
  body?: string;
  image?: string;
  subject?: string;
}

const CtaBand: React.FC<CtaBandProps> = ({
  eyebrow = 'Start planning',
  title = 'Tell us how you like to travel.\nWe will build the rest.',
  body = 'Send us your dates and a rough idea. You get a written plan with a real price — no obligation, no call centre, no follow-up spam.',
  image = 'https://images.pexels.com/photos/1287075/pexels-photo-1287075.jpeg',
  subject,
}) => {
  const { open } = useEnquiry();

  return (
    <section className="relative overflow-hidden bg-forest">
      <SmartImage
        src={image}
        alt=""
        wrapperClassName="absolute inset-0 h-full w-full"
      />
      <div className="scrim-hero absolute inset-0" />

      <Container className="relative">
        <div className="max-w-2xl py-24 md:py-32">
          <p className="mb-5 text-[11px] font-medium uppercase tracking-eyebrow text-terracotta">
            {eyebrow}
          </p>

          <h2 className="whitespace-pre-line font-display text-3xl leading-[1.14] tracking-tight text-white sm:text-4xl lg:text-[2.9rem]">
            {title}
          </h2>

          <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-white/70">
            {body}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => open(subject)}
              className="inline-flex items-center gap-2 rounded-sm bg-terracotta px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-terracotta-600"
            >
              Start an enquiry
              <ArrowRight size={15} />
            </button>

            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-2 rounded-sm border border-white/35 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white hover:text-forest"
            >
              <Phone size={15} />
              {site.phone}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default CtaBand;
