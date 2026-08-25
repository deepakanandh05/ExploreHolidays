import React from 'react';
import { ArrowUpRight, CalendarRange } from 'lucide-react';
import type { Destination } from '../../types';
import CardImage from '../ui/CardImage';
import TiltCard from '../ui/TiltCard';
import { useEnquiry } from '../../context/EnquiryContext';

const DestinationCard: React.FC<{ destination: Destination }> = ({
  destination,
}) => {
  const { open } = useEnquiry();

  return (
    <TiltCard className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-md border border-line bg-white transition-shadow duration-300 hover:shadow-card-hover">
        <CardImage
          src={destination.image}
          alt={destination.name}
          ratio="aspect-[4/3]"
          className="rounded-none border-0"
          imageClassName="group-hover:scale-[1.07]"
        >
          <div className="absolute bottom-3 left-3 z-10">
            <span className="rounded-full bg-brand px-3 py-1 text-[10px] font-bold uppercase tracking-eyebrow text-white">
              {destination.tag}
            </span>
          </div>
        </CardImage>

        <div className="flex flex-1 flex-col p-5">
          <p className="eyebrow">{destination.state}</p>

          <h3 className="mt-2 font-display text-xl font-bold leading-snug text-ink">
            {destination.name}
          </h3>

          <span className="rule my-4" />

          <p className="text-[14px] leading-relaxed text-muted line-clamp-3">
            {destination.description}
          </p>

          <div className="mt-auto flex items-center justify-between gap-3 pt-5">
            <span className="flex items-center gap-1.5 text-[12px] font-medium text-muted">
              <CalendarRange size={13} className="text-accent" />
              Best {destination.bestTime}
            </span>

            <button
              type="button"
              onClick={() => open(destination.name)}
              className="inline-flex items-center gap-1 text-[13px] font-bold text-ink transition-colors hover:text-accent"
            >
              Enquire
              <ArrowUpRight size={14} />
            </button>
          </div>
        </div>
      </article>
    </TiltCard>
  );
};

export default DestinationCard;
