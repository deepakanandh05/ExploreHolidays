import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Section from '../../ui/Section';
import SectionHeading from '../../ui/SectionHeading';
import Reveal from '../../ui/Reveal';
import CardCarousel from '../../carousel/CardCarousel';
import PackageCard from '../../cards/PackageCard';
import { featuredPackages } from '../../../data/packages';
import Decor from '../../ui/Decor';

const SignatureJourneys: React.FC = () => (
  <Section tone="white" blobs="warm">
    <Decor motif="ghats" className="right-[4%] top-6 w-[280px] xl:w-[340px]" />
    <SectionHeading
      eyebrow="Signature journeys"
      title={
        <>
          Itineraries we have run
          <br className="hidden sm:block" /> enough times to trust
        </>
      }
      lead="Each one is a starting point — tell us what to change and we will rework it around your dates."
      action={
        <Link
          to="/packages"
          className="inline-flex items-center gap-1.5 text-[14px] font-medium text-forest transition-colors hover:text-terracotta"
        >
          All packages
          <ArrowUpRight size={15} />
        </Link>
      }
    />

    <Reveal className="mt-12">
      <CardCarousel>
        {featuredPackages.map((pkg) => (
          <PackageCard key={pkg.id} pkg={pkg} />
        ))}
      </CardCarousel>
    </Reveal>
  </Section>
);

export default SignatureJourneys;
