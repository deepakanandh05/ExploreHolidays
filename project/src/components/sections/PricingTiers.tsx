import React from 'react';
import { Users, Check, ArrowRight } from 'lucide-react';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import { pricingTiers, standardInclusions } from '../../data/site';
import { formatPrice } from '../../data/packages';
import { useEnquiry } from '../../context/EnquiryContext';
import { cn } from '../../lib/cn';

const PricingTiers: React.FC = () => {
  const { open } = useEnquiry();

  return (
    <Section tone="shell" blobs="warm">
      <SectionHeading
        eyebrow="How pricing works"
        title={
          <>
            The bigger the group,
            <br className="hidden sm:block" /> the less each person pays
          </>
        }
        lead="Transport and guide costs are shared across the group, so we price by headcount rather than charging everyone the same."
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {pricingTiers.map((tier, i) => (
          <Reveal key={tier.name} delay={i * 0.07}>
            <div
              className={cn(
                'flex h-full flex-col rounded-md border p-6',
                tier.featured
                  ? 'border-forest bg-forest text-white'
                  : 'border-stone bg-white'
              )}
            >
              {tier.featured && (
                <span className="mb-4 w-fit rounded-sm bg-terracotta px-2.5 py-1 text-[10px] font-medium uppercase tracking-eyebrow text-white">
                  Best rate
                </span>
              )}

              <h3
                className={cn(
                  'font-display text-xl leading-snug',
                  tier.featured ? 'text-white' : 'text-ink'
                )}
              >
                {tier.name}
              </h3>

              <p
                className={cn(
                  'mt-2 flex items-center gap-1.5 text-[12px]',
                  tier.featured ? 'text-white/60' : 'text-slate/80'
                )}
              >
                <Users size={13} className="text-terracotta" />
                {tier.size}
              </p>

              <div className="mt-6">
                <p
                  className={cn(
                    'text-[11px] uppercase tracking-eyebrow',
                    tier.featured ? 'text-white/50' : 'text-slate/60'
                  )}
                >
                  Starts at
                </p>
                <p
                  className={cn(
                    'font-display text-3xl leading-none',
                    tier.featured ? 'text-white' : 'text-forest'
                  )}
                >
                  {formatPrice(tier.from)}
                </p>
                <p
                  className={cn(
                    'mt-1 text-[11px]',
                    tier.featured ? 'text-white/50' : 'text-slate/60'
                  )}
                >
                  per person
                </p>
              </div>

              <p
                className={cn(
                  'mt-5 text-[13px] leading-relaxed',
                  tier.featured ? 'text-white/70' : 'text-slate'
                )}
              >
                {tier.note}
              </p>

              <button
                type="button"
                onClick={() => open(`${tier.name} tier enquiry`)}
                className={cn(
                  'mt-auto inline-flex items-center justify-center gap-1.5 rounded-sm px-5 py-3 pt-3 text-[13px] font-medium transition-colors',
                  tier.featured
                    ? 'mt-6 bg-terracotta text-white hover:bg-terracotta-600'
                    : 'mt-6 border border-forest/25 text-forest hover:border-forest hover:bg-forest hover:text-white'
                )}
              >
                Get a quote
                <ArrowRight size={14} />
              </button>
            </div>
          </Reveal>
        ))}
      </div>

      {/* What every tier includes */}
      <Reveal className="mt-14">
        <div className="rounded-md border border-stone bg-white p-7 sm:p-9">
          <h3 className="font-display text-xl text-ink">
            Every tier includes
          </h3>
          <div className="mt-6 grid gap-x-10 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {standardInclusions.map((item) => (
              <p
                key={item}
                className="flex items-start gap-2.5 text-[14px] text-slate"
              >
                <Check size={15} className="mt-0.5 shrink-0 text-forest" />
                {item}
              </p>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
};

export default PricingTiers;
