import React from 'react';
import { Leaf, Route, ShieldCheck, Headset } from 'lucide-react';
import Section from '../../ui/Section';
import SectionHeading from '../../ui/SectionHeading';
import Reveal from '../../ui/Reveal';

const reasons = [
  {
    icon: Route,
    title: 'Routes we have driven ourselves',
    body: 'Nobody on the team recommends a road, a property or a restaurant they have not personally been to. If it is new to us, we say so.',
  },
  {
    icon: Leaf,
    title: 'Small groups, local operators',
    body: 'We work with family-run homestays and regional guides rather than coach fleets. It costs a little more and it is worth it.',
  },
  {
    icon: ShieldCheck,
    title: 'Written prices that hold',
    body: 'The number in your proposal is the number you pay. No fuel surcharge appearing the week before you travel.',
  },
  {
    icon: Headset,
    title: 'Reachable while you travel',
    body: 'Your coordinator has your itinerary open and their phone on for the entire trip, including weekends and the hours nobody wants to call.',
  },
];

const WhyUs: React.FC = () => (
  <Section tone="white">
    <SectionHeading
      eyebrow="How we work"
      title={
        <>
          Four things we will not
          <br className="hidden sm:block" /> compromise on
        </>
      }
    />

    <div className="mt-14 grid gap-x-12 gap-y-14 sm:grid-cols-2">
      {reasons.map((reason, i) => (
        <Reveal key={reason.title} delay={i * 0.07}>
          <div className="flex gap-6 border-t border-stone pt-7">
            <span className="font-display text-sm text-forest/25">
              {String(i + 1).padStart(2, '0')}
            </span>

            <div>
              <reason.icon
                size={22}
                strokeWidth={1.4}
                className="text-terracotta"
              />
              <h3 className="mt-5 font-display text-xl leading-snug text-ink">
                {reason.title}
              </h3>
              <p className="mt-3 max-w-md text-[14px] leading-relaxed text-slate">
                {reason.body}
              </p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  </Section>
);

export default WhyUs;
