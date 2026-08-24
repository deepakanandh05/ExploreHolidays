import React, { useMemo, useState } from 'react';
import PageHero from '../components/sections/PageHero';
import Section from '../components/ui/Section';
import SectionHeading from '../components/ui/SectionHeading';
import Chip from '../components/ui/Chip';
import Reveal from '../components/ui/Reveal';
import PackageCard from '../components/cards/PackageCard';
import CardCarousel from '../components/carousel/CardCarousel';
import CtaBand from '../components/sections/CtaBand';
import StatsBand from '../components/sections/StatsBand';
import PricingTiers from '../components/sections/PricingTiers';
import { featuredPackages, packages } from '../data/packages';
import type { PackageCategory } from '../types';
import Decor from '../components/ui/Decor';

const filters: { label: string; value: PackageCategory | 'all' }[] = [
  { label: 'Everything', value: 'all' },
  { label: 'South India', value: 'south-india' },
  { label: 'Group & college', value: 'group' },
  { label: 'Couples', value: 'honeymoon' },
  { label: 'Goa', value: 'goa' },
];

// Price sorting went with the prices — nothing on this page shows a number
// any more, so ordering by one would have been sorting on invisible data.
type Sort = 'featured' | 'duration' | 'rating';

const sorts: { label: string; value: Sort }[] = [
  { label: 'Featured', value: 'featured' },
  { label: 'Longest first', value: 'duration' },
  { label: 'Highest rated', value: 'rating' },
];

const PackagesPage: React.FC = () => {
  const [category, setCategory] = useState<PackageCategory | 'all'>('all');
  const [sort, setSort] = useState<Sort>('featured');

  const list = useMemo(() => {
    const filtered =
      category === 'all'
        ? [...packages]
        : packages.filter((p) => p.category.includes(category));

    switch (sort) {
      case 'duration':
        return filtered.sort((a, b) => b.days - a.days);
      case 'rating':
        return filtered.sort((a, b) => b.rating - a.rating);
      default:
        return filtered.sort(
          (a, b) => Number(b.featured) - Number(a.featured)
        );
    }
  }, [category, sort]);

  return (
    <>
      <PageHero
        eyebrow="Journeys"
        title="Every itinerary we run, start to finish"
        lead="All of them modifiable — treat these as the starting draft, not a fixed menu. Tell us your dates and headcount and we will quote it."
        image="https://images.pexels.com/photos/7800807/pexels-photo-7800807.jpeg?auto=compress&cs=tinysrgb&w=1920&h=760&fit=crop"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Packages' }]}
      />

      <Section tone="shell" size="tight">
        <SectionHeading
          eyebrow="Most booked"
          title="Start with these"
          lead="The itineraries that get requested most often, and the ones we know best."
        />
        <Reveal className="mt-12">
          <CardCarousel>
            {featuredPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </CardCarousel>
        </Reveal>
      </Section>

      <Section tone="white">
        <Decor motif="houseboat" className="right-[3%] top-8 w-[300px] xl:w-[360px]" />
        <div className="flex flex-col gap-6 border-b border-stone pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow mb-3">Type of journey</p>
            <div className="flex flex-wrap gap-2.5">
              {filters.map((f) => (
                <Chip
                  key={f.value}
                  active={category === f.value}
                  onClick={() => setCategory(f.value)}
                >
                  {f.label}
                </Chip>
              ))}
            </div>
          </div>

          <label className="flex items-center gap-3">
            <span className="text-[11px] uppercase tracking-eyebrow text-slate/70">
              Sort
            </span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="rounded-sm border border-stone bg-white px-4 py-2.5 text-[13px] text-ink focus:border-forest focus:outline-none"
            >
              {sorts.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <p className="mt-8 text-[13px] text-slate/70">
          Showing {list.length} of {packages.length} journeys
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((pkg, i) => (
            <Reveal key={pkg.id} delay={(i % 3) * 0.07}>
              <PackageCard pkg={pkg} />
            </Reveal>
          ))}
        </div>
      </Section>

      <PricingTiers />
      <StatsBand />
      <CtaBand />
    </>
  );
};

export default PackagesPage;
