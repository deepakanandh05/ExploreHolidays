import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { TourPackage } from '../../types';
import CardImage from '../ui/CardImage';
import Rating from '../ui/Rating';
import TiltCard from '../ui/TiltCard';
import { cn } from '../../lib/cn';

interface PackageCardProps {
  pkg: TourPackage;
  className?: string;
}

const PackageCard: React.FC<PackageCardProps> = ({ pkg, className }) => (
  <TiltCard className={cn('h-full', className)}>
    <article className="card-3d group flex h-full flex-col overflow-hidden rounded-md border border-line bg-white">
      <Link to={`/packages/${pkg.slug}`} className="block">
        <CardImage
          src={pkg.images[0]}
          alt={pkg.name}
          ratio="aspect-[4/3]"
          className="rounded-none border-0"
          imageClassName="group-hover:scale-[1.07]"
        >
          <div className="absolute bottom-3 left-3 z-10 flex gap-2">
            <span className="rounded-full bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-eyebrow text-white">
              {pkg.days}D / {pkg.nights}N
            </span>
            {pkg.featured && (
              <span className="rounded-full bg-brand px-3 py-1 text-[10px] font-bold uppercase tracking-eyebrow text-white">
                Popular
              </span>
            )}
          </div>
        </CardImage>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="eyebrow">{pkg.region}</p>

        <h3 className="mt-2 font-display text-xl font-bold leading-snug text-ink">
          <Link
            to={`/packages/${pkg.slug}`}
            className="transition-colors hover:text-accent"
          >
            {pkg.name}
          </Link>
        </h3>

        <span className="rule my-4" />

        <p className="text-[14px] leading-relaxed text-muted line-clamp-2">
          {pkg.shortDescription}
        </p>

        {/* Price and group size deliberately left off — the card sells the
            trip, and the number gets quoted once we know the headcount. */}
        <div className="mt-auto flex items-center justify-between gap-4 border-t border-line pt-5">
          <Rating value={pkg.rating} count={pkg.reviewCount} />

          <Link
            to={`/packages/${pkg.slug}`}
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-ink px-4 py-2.5 text-[13px] font-bold text-white transition-all hover:bg-accent"
          >
            See plan
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  </TiltCard>
);

export default PackageCard;
