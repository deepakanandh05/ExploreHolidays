import React from 'react';
import type { LucideIcon } from 'lucide-react';
import PageHero from './PageHero';
import CtaBand from './CtaBand';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Accordion from '../ui/Accordion';
import PackageCard from '../cards/PackageCard';
import CardImage from '../ui/CardImage';
import { packagesByCategory } from '../../data/packages';
import type { Faq, PackageCategory } from '../../types';
import { useEnquiry } from '../../context/EnquiryContext';

export interface ThemedLandingProps {
  category: PackageCategory;
  eyebrow: string;
  title: string;
  lead: string;
  heroImage: string;
  crumbLabel: string;
  featuresEyebrow: string;
  featuresTitle: React.ReactNode;
  featuresLead?: string;
  features: { icon: LucideIcon; title: string; body: string }[];
  aside?: {
    eyebrow: string;
    title: React.ReactNode;
    body: string[];
    image: string;
  };
  faqs?: Faq[];
  ctaTitle: string;
  ctaBody: string;
  enquirySubject: string;
}

const ThemedLanding: React.FC<ThemedLandingProps> = ({
  category,
  eyebrow,
  title,
  lead,
  heroImage,
  crumbLabel,
  featuresEyebrow,
  featuresTitle,
  featuresLead,
  features,
  aside,
  faqs,
  ctaTitle,
  ctaBody,
  enquirySubject,
}) => {
  const list = packagesByCategory(category);
  const { open } = useEnquiry();

  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        lead={lead}
        image={heroImage}
        crumbs={[{ label: 'Home', to: '/' }, { label: crumbLabel }]}
      />

      <Section tone="white">
        <SectionHeading
          eyebrow={featuresEyebrow}
          title={featuresTitle}
          lead={featuresLead}
        />

        <div className="mt-14 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 0.07}>
              <div className="border-t border-stone pt-6">
                <feature.icon
                  size={22}
                  strokeWidth={1.4}
                  className="text-terracotta"
                />
                <h3 className="mt-5 font-display text-lg leading-snug text-ink">
                  {feature.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-slate">
                  {feature.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {aside && (
        <Section tone="shell">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
            <Reveal className="lg:col-span-5">
              <CardImage src={aside.image} alt="" ratio="aspect-[4/5]" />
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <p className="eyebrow">{aside.eyebrow}</p>
              <h2 className="mt-4 font-display text-3xl leading-[1.14] tracking-tight text-ink sm:text-4xl">
                {aside.title}
              </h2>
              <span className="mt-7 block h-px w-16 bg-terracotta" />
              <div className="mt-7 space-y-5 text-[15px] leading-relaxed text-slate">
                {aside.body.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>
              <button
                type="button"
                onClick={() => open(enquirySubject)}
                className="mt-9 inline-flex items-center gap-2 rounded-sm bg-terracotta px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-terracotta-600"
              >
                Start an enquiry
              </button>
            </Reveal>
          </div>
        </Section>
      )}

      <Section tone="white">
        <SectionHeading
          eyebrow="Itineraries"
          title={
            list.length === 1
              ? 'The package we run for this'
              : `${list.length} journeys in this category`
          }
          lead="Every one is a starting draft. Tell us what to change and we will rework it around your dates and group."
        />

        {list.length === 0 ? (
          <div className="mt-12 rounded-md border border-stone bg-shell px-6 py-20 text-center">
            <p className="font-display text-xl text-ink">
              Nothing published here yet
            </p>
            <p className="mt-3 text-[14px] text-slate">
              We plan these to order — send us an enquiry and we will build one.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((pkg, i) => (
              <Reveal key={pkg.id} delay={(i % 3) * 0.07}>
                <PackageCard pkg={pkg} />
              </Reveal>
            ))}
          </div>
        )}
      </Section>

      {faqs && faqs.length > 0 && (
        <Section tone="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="eyebrow">Questions</p>
              <h2 className="mt-4 font-display text-3xl leading-tight text-ink">
                Before you ask
              </h2>
            </div>
            <div className="lg:col-span-8">
              <Accordion items={faqs} />
            </div>
          </div>
        </Section>
      )}

      <CtaBand
        eyebrow="Start planning"
        title={ctaTitle}
        body={ctaBody}
        image={heroImage}
        subject={enquirySubject}
      />
    </>
  );
};

export default ThemedLanding;
