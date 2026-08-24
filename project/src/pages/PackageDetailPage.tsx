import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  MapPin,
  Calendar,
  Users,
  Check,
  X,
  ArrowLeft,
  ArrowRight,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import {
  formatPrice,
  getPackageBySlug,
  relatedPackages,
} from '../data/packages';
import { faqs } from '../data/stats';
import { site } from '../data/site';
import Section from '../components/ui/Section';
import Container from '../components/ui/Container';
import SmartImage from '../components/ui/SmartImage';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import Rating from '../components/ui/Rating';
import Reveal from '../components/ui/Reveal';
import Accordion from '../components/ui/Accordion';
import PackageCard from '../components/cards/PackageCard';
import GalleryLightbox from '../components/carousel/GalleryLightbox';
import CtaBand from '../components/sections/CtaBand';
import { useEnquiry } from '../context/EnquiryContext';
import { cn } from '../lib/cn';

const tabs = ['Overview', 'Itinerary', 'Inclusions', 'Questions'] as const;
type Tab = (typeof tabs)[number];

const PackageDetailPage: React.FC = () => {
  const { slug } = useParams();
  const pkg = getPackageBySlug(slug);
  const [tab, setTab] = useState<Tab>('Overview');
  const [lightbox, setLightbox] = useState<number | null>(null);
  const { open } = useEnquiry();

  if (!pkg) {
    return (
      <Section tone="white" size="loose">
        <div className="text-center">
          <p className="eyebrow">404</p>
          <h1 className="mt-4 font-display text-3xl text-ink">
            We could not find that journey
          </h1>
          <p className="mt-4 text-[15px] text-slate">
            It may have been renamed or retired.
          </p>
          <Link
            to="/packages"
            className="mt-8 inline-flex items-center gap-2 rounded-sm bg-forest px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-forest-600"
          >
            <ArrowLeft size={15} />
            Back to all packages
          </Link>
        </div>
      </Section>
    );
  }

  const related = relatedPackages(pkg);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-forest">
        <SmartImage
          src={pkg.images[0]}
          alt={pkg.name}
          eager
          wrapperClassName="absolute inset-0 h-full w-full"
        />
        <div className="scrim-hero absolute inset-0" />

        <Container className="relative">
          <div className="py-20 md:py-28">
            <div className="mb-7 [&_a]:text-white/50 [&_a:hover]:text-white [&_span]:text-white/80 [&_svg]:text-white/25">
              <Breadcrumbs
                items={[
                  { label: 'Home', to: '/' },
                  { label: 'Packages', to: '/packages' },
                  { label: pkg.name },
                ]}
              />
            </div>

            <p className="mb-4 text-[11px] font-medium uppercase tracking-eyebrow text-terracotta">
              {pkg.region}
            </p>

            <h1 className="max-w-3xl font-display text-[2.3rem] leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
              {pkg.name}
            </h1>

            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/70">
              {pkg.shortDescription}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 text-[13px] text-white/80">
              <span className="flex items-center gap-2">
                <Calendar size={15} className="text-terracotta" />
                {pkg.days} days / {pkg.nights} nights
              </span>
              <span className="flex items-center gap-2">
                <Users size={15} className="text-terracotta" />
                {pkg.groupSize}
              </span>
              <Rating
                value={pkg.rating}
                count={pkg.reviewCount}
                tone="light"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Gallery strip */}
      <div className="border-b border-stone bg-white">
        <Container>
          <div className="grid grid-cols-3 gap-3 py-4 md:gap-4">
            {pkg.images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setLightbox(i)}
                className="group relative overflow-hidden rounded-sm"
              >
                <SmartImage
                  src={src}
                  alt={`${pkg.name} photograph ${i + 1}`}
                  wrapperClassName="aspect-[16/10] w-full"
                  className="transition-transform duration-700 group-hover:scale-105"
                />
              </button>
            ))}
          </div>
        </Container>
      </div>

      {/* Body */}
      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            {/* Tabs */}
            <div className="flex flex-wrap gap-1 border-b border-stone">
              {tabs.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  className={cn(
                    '-mb-px border-b-2 px-5 py-3.5 text-[14px] font-medium transition-colors',
                    tab === t
                      ? 'border-terracotta text-forest'
                      : 'border-transparent text-slate hover:text-forest'
                  )}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="pt-10">
              {tab === 'Overview' && (
                <Reveal>
                  <h2 className="font-display text-2xl leading-snug text-ink">
                    About this journey
                  </h2>
                  <p className="mt-5 text-[15px] leading-relaxed text-slate">
                    {pkg.culture}
                  </p>

                  <h3 className="mt-12 font-display text-xl text-ink">
                    Places you will visit
                  </h3>
                  <div className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                    {pkg.popularDestinations.map((d) => (
                      <p
                        key={d}
                        className="flex items-center gap-2.5 border-b border-stone/70 py-2.5 text-[14px] text-slate"
                      >
                        <MapPin size={14} className="shrink-0 text-terracotta" />
                        {d}
                      </p>
                    ))}
                  </div>

                  <h3 className="mt-12 font-display text-xl text-ink">
                    Highlights
                  </h3>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {pkg.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-sm border border-stone px-3.5 py-2 text-[13px] text-slate"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </Reveal>
              )}

              {tab === 'Itinerary' && (
                <Reveal>
                  <h2 className="font-display text-2xl leading-snug text-ink">
                    Day by day
                  </h2>

                  <ol className="mt-8">
                    {pkg.itinerary.map((day, i) => (
                      <li
                        key={day.day}
                        className="relative border-l border-stone pb-10 pl-9 last:pb-0"
                      >
                        <span className="absolute -left-[13px] top-0 flex h-6 w-6 items-center justify-center rounded-full bg-forest font-display text-[11px] text-white">
                          {day.day}
                        </span>

                        <p className="text-[11px] uppercase tracking-eyebrow text-terracotta">
                          Day {day.day}
                          {i === pkg.itinerary.length - 1 && ' · Departure'}
                        </p>

                        <h3 className="mt-2 font-display text-xl text-ink">
                          {day.title}
                        </h3>

                        <ul className="mt-4 space-y-2">
                          {day.activities.map((a) => (
                            <li
                              key={a}
                              className="flex items-start gap-3 text-[14px] text-slate"
                            >
                              <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-terracotta" />
                              {a}
                            </li>
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ol>
                </Reveal>
              )}

              {tab === 'Inclusions' && (
                <Reveal>
                  <div className="grid gap-12 sm:grid-cols-2">
                    <div>
                      <h2 className="font-display text-xl text-ink">
                        What is included
                      </h2>
                      <ul className="mt-5 space-y-3">
                        {pkg.inclusions.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-[14px] text-slate"
                          >
                            <Check
                              size={15}
                              className="mt-0.5 shrink-0 text-forest"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h2 className="font-display text-xl text-ink">
                        What is not
                      </h2>
                      <ul className="mt-5 space-y-3">
                        {pkg.exclusions.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-[14px] text-slate"
                          >
                            <X
                              size={15}
                              className="mt-0.5 shrink-0 text-terracotta"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              )}

              {tab === 'Questions' && (
                <Reveal>
                  <h2 className="mb-8 font-display text-2xl leading-snug text-ink">
                    Common questions
                  </h2>
                  <Accordion items={faqs.slice(0, 6)} />
                </Reveal>
              )}
            </div>
          </div>

          {/* Sticky booking rail */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="border border-stone bg-white p-7 shadow-card">
                <p className="text-[11px] uppercase tracking-eyebrow text-slate/60">
                  Starting from
                </p>
                <p className="mt-2 font-display text-4xl leading-none text-forest">
                  {formatPrice(pkg.price)}
                </p>
                <p className="mt-2 text-[13px] text-slate/70">
                  per person, twin sharing
                </p>

                <span className="my-6 block h-px w-full bg-stone" />

                <dl className="space-y-3 text-[13px]">
                  <div className="flex justify-between">
                    <dt className="text-slate/70">Duration</dt>
                    <dd className="text-ink">
                      {pkg.days}D / {pkg.nights}N
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate/70">Group size</dt>
                    <dd className="text-ink">{pkg.groupSize}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate/70">Region</dt>
                    <dd className="text-right text-ink">{pkg.region}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => open(pkg.name)}
                  className="mt-7 flex w-full items-center justify-center gap-2 rounded-sm bg-terracotta px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-terracotta-600"
                >
                  Enquire about this trip
                  <ArrowRight size={15} />
                </button>

                <a
                  href={site.phoneHref}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-sm border border-stone px-6 py-3.5 text-sm font-medium text-forest transition-colors hover:border-forest"
                >
                  <Phone size={15} />
                  {site.phone}
                </a>

                <p className="mt-5 flex items-start gap-2 text-[12px] leading-relaxed text-slate/70">
                  <ShieldCheck size={14} className="mt-0.5 shrink-0 text-forest" />
                  Free cancellation up to 48 hours before departure. Written
                  price, no surcharges.
                </p>
              </div>

              <div className="mt-6 border border-stone bg-shell p-7">
                <p className="font-display text-lg text-ink">
                  Want it changed?
                </p>
                <p className="mt-3 text-[13px] leading-relaxed text-slate">
                  Add a day, swap a stop, upgrade the stay. Tell us what you had
                  in mind and we will send a revised plan and price, usually
                  within a working day.
                </p>
                <button
                  type="button"
                  onClick={() => open(`Customise: ${pkg.name}`)}
                  className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-forest transition-colors hover:text-terracotta"
                >
                  Request a change
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      {/* Related */}
      {related.length > 0 && (
        <Section tone="shell">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow">You may also like</p>
              <h2 className="mt-3 font-display text-2xl leading-snug text-ink sm:text-3xl">
                Similar journeys
              </h2>
            </div>
            <Link
              to="/packages"
              className="hidden items-center gap-1.5 text-[14px] font-medium text-forest transition-colors hover:text-terracotta sm:inline-flex"
            >
              All packages
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <PackageCard key={r.id} pkg={r} />
            ))}
          </div>
        </Section>
      )}

      <CtaBand subject={pkg.name} image={pkg.images[1] ?? pkg.images[0]} />

      <GalleryLightbox
        images={pkg.images.map((src) => ({ src, caption: pkg.name }))}
        index={lightbox}
        onClose={() => setLightbox(null)}
        onChange={setLightbox}
      />
    </>
  );
};

export default PackageDetailPage;
