import React, { useMemo, useState } from 'react';
import PageHero from '../components/sections/PageHero';
import Section from '../components/ui/Section';
import Chip from '../components/ui/Chip';
import Reveal from '../components/ui/Reveal';
import DestinationCard from '../components/cards/DestinationCard';
import CtaBand from '../components/sections/CtaBand';
import { destinationTags, destinations, states } from '../data/destinations';
import type { StateName } from '../types';

const DestinationsPage: React.FC = () => {
  const [state, setState] = useState<StateName | 'All'>('All');
  const [tag, setTag] = useState('All');

  const filtered = useMemo(
    () =>
      destinations.filter(
        (d) =>
          (state === 'All' || d.state === state) &&
          (tag === 'All' || d.tag === tag)
      ),
    [state, tag]
  );

  return (
    <>
      <PageHero
        eyebrow="Where we go"
        title="Every destination, and the reason to pick each one"
        lead="Hill stations, backwaters, coastline, wildlife and ruins — filtered so you can find the kind of trip you actually want."
        image="https://images.pexels.com/photos/35710118/pexels-photo-35710118.jpeg?auto=compress&cs=tinysrgb&w=1920&h=760&fit=crop"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Destinations' }]}
      />

      <Section tone="white" blobs="warm">
        {/* The filters sit in their own panel — loose on the page they read as
            stray text on a blank sheet. */}
        <div className="flex flex-col gap-7 rounded-lg border border-line bg-sand/70 p-6 backdrop-blur-sm sm:p-8">
          <div>
            <p className="eyebrow mb-3">State</p>
            <div className="flex flex-wrap gap-2.5">
              <Chip active={state === 'All'} onClick={() => setState('All')}>
                All states
              </Chip>
              {states.map((s) => (
                <Chip key={s} active={state === s} onClick={() => setState(s)}>
                  {s}
                </Chip>
              ))}
            </div>
          </div>

          <div className="border-t border-line pt-6">
            <p className="eyebrow mb-3">Type of place</p>
            <div className="flex flex-wrap gap-2.5">
              {destinationTags.map((t) => (
                <Chip key={t} active={tag === t} onClick={() => setTag(t)}>
                  {t}
                </Chip>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-9 flex items-center gap-3 text-[13px] text-muted">
          <span className="h-px w-8 bg-brand" />
          <span>
            <span className="font-bold text-ink">{filtered.length}</span> of{' '}
            {destinations.length} destinations
          </span>
        </p>

        {filtered.length === 0 ? (
          <div className="mt-8 rounded-lg border border-line bg-sand px-6 py-20 text-center">
            <p className="font-display text-xl text-ink">
              Nothing matches that combination
            </p>
            <p className="mt-3 text-[14px] text-slate">
              Try widening the state or the type of place.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((destination, i) => (
              <Reveal key={destination.id} delay={(i % 3) * 0.07}>
                <DestinationCard destination={destination} />
              </Reveal>
            ))}
          </div>
        )}
      </Section>

      <CtaBand
        eyebrow="Not sure where to start?"
        title={'Tell us the month.\nWe will tell you where to go.'}
        body="Half of what makes a South India trip good is going to the right place at the right time. Send us your dates and we will shortlist three options."
      />
    </>
  );
};

export default DestinationsPage;
