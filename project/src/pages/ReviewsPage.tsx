import React from 'react';
import { ShieldCheck, Gem, Headset, Quote } from 'lucide-react';
import PageHero from '../components/sections/PageHero';
import Section from '../components/ui/Section';
import SectionHeading from '../components/ui/SectionHeading';
import Rating from '../components/ui/Rating';
import Reveal from '../components/ui/Reveal';
import TestimonialCarousel from '../components/carousel/TestimonialCarousel';
import StatsBand from '../components/sections/StatsBand';
import CtaBand from '../components/sections/CtaBand';
import {
  averageRating,
  ratingBreakdown,
  testimonials,
} from '../data/testimonials';

const trustPoints = [
  {
    icon: ShieldCheck,
    title: 'Licensed and insured',
    body: 'Registered tour operator with liability cover on every departure and vetted, licensed drivers.',
  },
  {
    icon: Gem,
    title: 'Inspected properties',
    body: 'Nothing goes on the list until someone from the team has stayed a night in it.',
  },
  {
    icon: Headset,
    title: 'Reachable on the road',
    body: 'Your coordinator stays on call for the whole trip — including the hours nobody wants to phone.',
  },
];

const ReviewsPage: React.FC = () => (
  <>
    <PageHero
      eyebrow="Reviews"
      title="What travellers say when they get back"
      lead="Unedited feedback from journeys we planned. We publish the four-star ones too — they are usually the most useful."
      image="https://images.pexels.com/photos/35710118/pexels-photo-35710118.jpeg?auto=compress&cs=tinysrgb&w=1920&h=760&fit=crop"
      crumbs={[{ label: 'Home', to: '/' }, { label: 'Reviews' }]}
    />

    {/* Rating summary */}
    <Section tone="white" size="tight">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <p className="font-display text-6xl leading-none text-forest">
            {averageRating.toFixed(1)}
          </p>
          <Rating value={averageRating} showValue={false} className="mt-4" />
          <p className="mt-4 text-[14px] text-slate">
            Average across {testimonials.length} verified reviews from travellers
            who completed a trip with us.
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="space-y-3">
            {ratingBreakdown.map((row) => {
              const pct = (row.count / testimonials.length) * 100;
              return (
                <div key={row.star} className="flex items-center gap-4">
                  <span className="w-10 shrink-0 text-[13px] text-slate/70">
                    {row.star} star
                  </span>
                  <span className="h-1.5 flex-1 bg-stone">
                    <span
                      className="block h-1.5 bg-terracotta"
                      style={{ width: `${pct}%` }}
                    />
                  </span>
                  <span className="w-6 shrink-0 text-right text-[13px] text-slate/70">
                    {row.count}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-3">
          <Quote size={26} className="text-terracotta/30" />
          <p className="mt-4 font-display text-lg leading-snug text-ink">
            We do not filter reviews or chase people to change them.
          </p>
        </div>
      </div>
    </Section>

    <Section tone="shell">
      <SectionHeading
        eyebrow="In their words"
        title="Every review, unedited"
      />
      <Reveal className="mt-12">
        <TestimonialCarousel testimonials={testimonials} />
      </Reveal>
    </Section>

    <StatsBand />

    <Section tone="white">
      <SectionHeading
        eyebrow="Why travellers trust us"
        title={
          <>
            The unglamorous things
            <br className="hidden sm:block" /> that actually matter
          </>
        }
      />

      <div className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-3">
        {trustPoints.map((point, i) => (
          <Reveal key={point.title} delay={i * 0.08}>
            <div className="border-t border-stone pt-6">
              <point.icon
                size={22}
                strokeWidth={1.4}
                className="text-terracotta"
              />
              <h3 className="mt-5 font-display text-xl leading-snug text-ink">
                {point.title}
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-slate">
                {point.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

    </Section>

    <CtaBand
      eyebrow="Ready when you are"
      title={'Create your own story.\nStart with a conversation.'}
    />
  </>
);

export default ReviewsPage;
