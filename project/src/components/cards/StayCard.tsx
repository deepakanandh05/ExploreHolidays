import React from 'react';
import type { Stay } from '../../types';
import CardImage from '../ui/CardImage';
import TiltCard from '../ui/TiltCard';

/**
 * Deliberately just the photograph.
 *
 * The property name, nightly rate and "check dates" action were all removed —
 * rooms are quoted as part of an itinerary, so surfacing a per-night price
 * card by card set the wrong expectation. Only the star tier stays, because
 * the filter above the grid works on it.
 */
const StayCard: React.FC<{ stay: Stay }> = ({ stay }) => (
  <TiltCard className="h-full">
    <article className="card-3d group h-full overflow-hidden rounded-md border border-line bg-white">
      <CardImage
        src={stay.images[0]}
        alt={`${stay.category} property in ${stay.location}`}
        ratio="aspect-[4/3]"
        className="rounded-none border-0"
        imageClassName="group-hover:scale-[1.07]"
      >
        <div className="scrim-soft pointer-events-none absolute inset-0" />

        <span className="absolute bottom-3 left-3 z-10 rounded-full bg-brand px-3 py-1 text-[10px] font-bold uppercase tracking-eyebrow text-white">
          {stay.category}
        </span>
      </CardImage>
    </article>
  </TiltCard>
);

export default StayCard;
