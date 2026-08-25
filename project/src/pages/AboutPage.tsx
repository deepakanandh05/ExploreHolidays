import React from 'react';
import { Target, Eye, Compass } from 'lucide-react';
import PageHero from '../components/sections/PageHero';
import Section from '../components/ui/Section';
import SectionHeading from '../components/ui/SectionHeading';
import CardImage from '../components/ui/CardImage';
import SmartImage from '../components/ui/SmartImage';
import Reveal from '../components/ui/Reveal';
import StatsBand from '../components/sections/StatsBand';
import CtaBand from '../components/sections/CtaBand';
import { services, site } from '../data/site';
import Decor from '../components/ui/Decor';

const pillars = [
  {
    icon: Target,
    title: 'Our mission',
    body: 'To plan journeys across India that are paced like holidays rather than itineraries — fewer stops, longer at each, and honest advice about what is worth your time.',
  },
  {
    icon: Eye,
    title: 'Our vision',
    body: 'To be the operator people recommend to their own family — because we told them the truth about a destination even when it cost us a booking.',
  },
  {
    icon: Compass,
    title: 'How we plan',
    body: 'Routes driven, properties slept in and guides worked with before they reach your proposal. Nothing here is a listing we have only read about.',
  },
];

const AboutPage: React.FC = () => (
  <>
    <PageHero
      eyebrow={`Since ${site.established}`}
      title="Budget group tours, planned properly"
      lead="A tour operator out of Ariyalur, running customizable group and family holidays across Kerala, Karnataka and Tamil Nadu since 2018."
      image="https://images.pexels.com/photos/32262515/pexels-photo-32262515.jpeg?auto=compress&cs=tinysrgb&w=1920&h=760&fit=crop"
      crumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
    />

    <Section tone="white">
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-6 lg:order-2">
          <div className="relative">
            <CardImage
              src="https://i.pinimg.com/1200x/40/d8/c7/40d8c72bb56ec9eca7083a5d8e1d41e6.jpg"
              alt="Nilgiri hills"
              ratio="aspect-[4/5]"
              className="ml-auto w-[80%]"
            />
            <div className="absolute -bottom-8 left-0 w-[50%] overflow-hidden rounded-md border-[6px] border-white shadow-card">
              <SmartImage
                src="https://i.pinimg.com/736x/a6/88/35/a68835737f00b554d543f47e9a3e4ba5.jpg"
                alt="Spice plantation"
                wrapperClassName="aspect-[4/3] w-full"
              />
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-6 lg:order-1">
          <Reveal>
            <p className="eyebrow">Our story</p>
            <h2 className="mt-4 font-display text-[2rem] font-extrabold leading-[1.08] tracking-[-0.008em] text-ink sm:text-[2.6rem]">
              A good trip should not
              <br className="hidden sm:block" /> depend on{' '}
              <span className="accent-italic">how much</span>
              <br className="hidden sm:block" /> you can spend.
            </h2>

            <span className="mt-7 block h-px w-16 bg-terracotta" />

            <div className="mt-7 space-y-5 text-[15px] leading-relaxed text-slate">
              <p>
                We started in {site.established} running budget group trips from
                central Tamil Nadu into Kerala. The problem we kept seeing was
                that cheap trips were badly planned and well-planned trips were
                expensive, and nobody seemed interested in doing both.
              </p>
              <p>
                So we built the pricing around headcount instead. Transport and
                guide costs get shared across the group, which means seven
                people pay ₹3,239 each for a trip that would cost a couple
                ₹5,499 — same route, same hotels, same food.
              </p>
              <p>
                Today we run customizable packages across Kerala, Karnataka and
                Tamil Nadu, plus a Goa desk, from our office at Sendurai in
                Ariyalur. It is open around the clock, which matters more than
                it sounds when a train is late.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>

    <Section tone="shell">
      <Decor motif="gopuram" className="right-[6%] top-10 w-[190px] xl:w-[230px]" />
      <SectionHeading
        eyebrow="What we stand for"
        title={
          <>
            Three things we say{' '}
            <span className="accent-italic">out loud</span>
            <br className="hidden sm:block" /> so you can hold us to them
          </>
        }
      />

      <div className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-3">
        {pillars.map((pillar, i) => (
          <Reveal key={pillar.title} delay={i * 0.08}>
            <div className="border-t border-stone pt-7">
              <pillar.icon
                size={22}
                strokeWidth={1.4}
                className="text-terracotta"
              />
              <h3 className="mt-5 font-display text-xl leading-snug text-ink">
                {pillar.title}
              </h3>
              <p className="mt-4 text-[14px] leading-relaxed text-slate">
                {pillar.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>

    <StatsBand />

    {/* What they actually sell — five compact tiles rather than five
        paragraphs, so it scans in a couple of seconds. */}
    <Section tone="white" blobs="warm">
      <SectionHeading
        eyebrow="What we do"
        title="Five things we handle"
        lead="Book any of it as part of a package, or on its own."
      />

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => (
          <Reveal key={service.title} delay={(i % 3) * 0.07}>
            <div className="group h-full rounded-md border border-line bg-white/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-card-hover">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand/15 font-display text-[15px] font-bold text-brand-700 transition-colors group-hover:bg-brand group-hover:text-white">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-5 font-display text-[17px] font-bold leading-snug text-ink">
                {service.title}
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-muted">
                {service.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>

    <CtaBand />
  </>
);

export default AboutPage;
