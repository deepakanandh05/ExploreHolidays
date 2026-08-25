import React from 'react';
import { Compass, HeartHandshake, Clock3 } from 'lucide-react';
import Section from '../../ui/Section';
import Reveal from '../../ui/Reveal';
import { trustMarkers } from '../../../data/stats';

const icons = [Compass, HeartHandshake, Clock3];

const PositioningStrip: React.FC = () => (
  <Section tone="brand" size="tight">
    <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
      <Reveal className="lg:col-span-5">
        <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-eyebrow text-leaf">
          <span aria-hidden className="h-[3px] w-6 rounded-full bg-leaf/70" />
          Why us
        </p>
        <h2 className="mt-4 font-display text-[2rem] font-extrabold leading-[1.06] text-white sm:text-[2.6rem]">
          A trusted partner
          <br className="hidden sm:block" /> in South India, and{' '}
          <span className="accent-italic">beyond it.</span>
        </h2>
      </Reveal>

      <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
        {trustMarkers.map((marker, i) => {
          const Icon = icons[i];
          return (
            <Reveal key={marker.title} delay={i * 0.08}>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/12 text-leaf ring-1 ring-inset ring-white/20">
                <Icon size={18} strokeWidth={1.5} />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold leading-snug text-white">
                {marker.title}
              </h3>
              <p className="mt-2.5 text-[14px] leading-relaxed text-white/70">
                {marker.body}
              </p>
            </Reveal>
          );
        })}
      </div>
    </div>
  </Section>
);

export default PositioningStrip;
