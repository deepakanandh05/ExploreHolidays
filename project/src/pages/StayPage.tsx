import React, { useMemo, useState } from 'react';
import PageHero from '../components/sections/PageHero';
import Section from '../components/ui/Section';
import Chip from '../components/ui/Chip';
import Reveal from '../components/ui/Reveal';
import StayCard from '../components/cards/StayCard';
import CtaBand from '../components/sections/CtaBand';
import { stayCategories, stays } from '../data/stays';
import type { StayCategory } from '../types';

const StayPage: React.FC = () => {
  const [category, setCategory] = useState<StayCategory | 'All'>('All');

  const list = useMemo(
    () =>
      category === 'All'
        ? stays
        : stays.filter((s) => s.category === category),
    [category]
  );

  return (
    <>
      <PageHero
        eyebrow="Accommodation"
        title="Nine properties we have actually slept in"
        lead="Two-star hill hotels through to backwater resorts. We book these directly, which is why we can hold a room faster than an online listing can."
        image="https://images.pexels.com/photos/37610710/pexels-photo-37610710.jpeg?auto=compress&cs=tinysrgb&w=1920"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Stays' }]}
      />

      <Section tone="white">
        <div className="flex flex-col gap-6 border-b border-stone pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow mb-3">Property type</p>
            <div className="flex flex-wrap gap-2.5">
              <Chip
                active={category === 'All'}
                onClick={() => setCategory('All')}
              >
                All properties
              </Chip>
              {stayCategories.map((c) => (
                <Chip
                  key={c}
                  active={category === c}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </Chip>
              ))}
            </div>
          </div>

          <p className="text-[13px] text-slate/70">
            Rooms are quoted with your itinerary — just tell us the dates.
          </p>
        </div>

        <p className="mt-8 text-[13px] text-slate/70">
          Showing {list.length} of {stays.length} properties
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((stay, i) => (
            <Reveal key={stay.id} delay={(i % 3) * 0.07}>
              <StayCard stay={stay} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="shell" size="tight">
        <div className="grid gap-10 md:grid-cols-3">
          {[
            {
              title: 'Rooms are twin-sharing',
              body: 'Breakfast and taxes are included at every property listed here. Triple occupancy and extra beds can be arranged on request.',
            },
            {
              title: 'Booked as part of a package',
              body: 'Stays are bundled into your itinerary rather than sold standalone, which is how we keep them cheaper than booking direct.',
            },
            {
              title: 'Peak season moves fast',
              body: 'October to February the good rooms go six to eight weeks out. Tell us your dates early and we will hold one.',
            },
          ].map((note) => (
            <div key={note.title} className="border-t border-stone pt-6">
              <h3 className="font-display text-lg leading-snug text-ink">
                {note.title}
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-slate">
                {note.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand
        eyebrow="Need a room held?"
        title={'Tell us the dates.\nWe will check availability today.'}
        body="We deal with these properties directly, which means we can usually confirm a room faster than an online listing can."
        image="https://images.pexels.com/photos/6821435/pexels-photo-6821435.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />
    </>
  );
};

export default StayPage;
