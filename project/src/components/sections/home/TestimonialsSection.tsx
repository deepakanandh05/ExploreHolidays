import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Section from '../../ui/Section';
import SectionHeading from '../../ui/SectionHeading';
import Reveal from '../../ui/Reveal';
import TestimonialCarousel from '../../carousel/TestimonialCarousel';
import { averageRating, testimonials } from '../../../data/testimonials';

const TestimonialsSection: React.FC = () => (
  <Section tone="shell" blobs="cool">
    <SectionHeading
      eyebrow={`${averageRating} average from ${testimonials.length} reviews`}
      title={
        <>
          What travellers say
          <br className="hidden sm:block" /> when they get back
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

    <Reveal className="mt-12">
      <TestimonialCarousel testimonials={testimonials} />
    </Reveal>
  </Section>
);

export default TestimonialsSection;
