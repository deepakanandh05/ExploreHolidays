import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Section from '../../ui/Section';
import Reveal from '../../ui/Reveal';
import CardImage from '../../ui/CardImage';
import SmartImage from '../../ui/SmartImage';
import { site } from '../../../data/site';

const OurStory: React.FC = () => (
  <Section tone="shell">
    <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
      <Reveal className="lg:col-span-5">
        <div className="relative">
          <CardImage
            src="https://i.pinimg.com/1200x/b9/74/0a/b9740a34ba67edb133591cb297723efa.jpg"
            alt="Tea gardens in Munnar"
            ratio="aspect-[4/5]"
            className="w-[80%]"
          />

          <div className="absolute -bottom-8 right-0 w-[52%] overflow-hidden rounded-md border-[6px] border-white shadow-card">
            <SmartImage
              src="https://i.pinimg.com/1200x/37/ea/24/37ea24ade5b606ce71e939509a6f88be.jpg"
              alt="Backwaters near Alleppey"
              wrapperClassName="aspect-[4/3] w-full"
            />
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.1} className="lg:col-span-7 lg:pl-6">
        <p className="eyebrow">Our story</p>

        <h2 className="mt-4 font-display text-3xl leading-[1.14] tracking-tight text-ink sm:text-4xl lg:text-[2.6rem]">
          We started because the
          <br className="hidden sm:block" /> itineraries we were sold
          <br className="hidden sm:block" /> always felt rushed.
        </h2>

        <span className="mt-7 block h-px w-16 bg-terracotta" />

        <div className="mt-7 space-y-5 text-[15px] leading-relaxed text-slate">
          <p>
            Explorekey Holidays began in {site.established} with a stubborn
            opinion — that a good trip is measured by what you leave out, not
            what you cram in. Six stops in a day is a logistics exercise. Two is
            a holiday.
          </p>
          <p>
            We plan across India, from the Himalaya to the Andamans, and we know
            the South best of all — it is where we started and where we have
            driven every route ourselves. Private journeys, corporate offsites
            and destination weddings, all built the same way.
          </p>
        </div>

        <Link
          to="/about"
          className="mt-9 inline-flex items-center gap-2 rounded-sm border border-forest/25 px-6 py-3.5 text-sm font-medium text-forest transition-all hover:border-forest hover:bg-forest hover:text-white"
        >
          More about us
          <ArrowUpRight size={15} />
        </Link>
      </Reveal>
    </div>
  </Section>
);

export default OurStory;
