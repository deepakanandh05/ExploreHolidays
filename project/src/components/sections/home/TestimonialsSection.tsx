import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Section from '../../ui/Section';
import SectionHeading from '../../ui/SectionHeading';
import Reveal from '../../ui/Reveal';
import ArcCarousel from '../../carousel/ArcCarousel';
import { averageRating, testimonials } from '../../../data/testimonials';

const TestimonialsSection: React.FC = () => (
  <Section tone="shell" blobs="cool">
    <SectionHeading
      eyebrow={`${averageRating} average from ${testimonials.length} reviews`}
      title={
        <>
          Journeys in frames,
          <br className="hidden sm:block" /> in their words
        </>
      }
      action={
        <Link
          to="/reviews"
          className="inline-flex items-center gap-1.5 text-[14px] font-medium text-forest transition-colors hover:text-terracotta"
        >
          All reviews
          <ArrowUpRight size={15} />
        </Link>
      }
    />

    {/* The carousel bleeds past the container on purpose — the arc needs the
        full width to read as a curve rather than as a row of crooked cards. */}
    <Reveal className="mt-4">
      <ArcCarousel testimonials={testimonials} />
    </Reveal>
  </Section>
);

export default TestimonialsSection;
