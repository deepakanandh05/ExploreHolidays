import React from 'react';
import { Plus } from 'lucide-react';
import type { Experience } from '../../types';
import SmartImage from '../ui/SmartImage';

interface ExperienceCardProps {
  experience: Experience;
  onOpen: () => void;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({
  experience,
  onOpen,
}) => (
  <button
    type="button"
    onClick={onOpen}
    className="group relative block w-full overflow-hidden rounded-md text-left"
  >
    <SmartImage
      src={experience.image}
      alt={experience.name}
      wrapperClassName="aspect-[4/3] w-full"
      className="transition-transform duration-[900ms] ease-out group-hover:scale-[1.07]"
    />

    <div className="scrim pointer-events-none absolute inset-0" />

    <div className="absolute inset-x-0 bottom-0 p-5">
      <p className="text-[10px] font-medium uppercase tracking-eyebrow text-terracotta">
        {experience.category}
      </p>
      <h3 className="mt-1.5 font-display text-lg leading-snug text-white">
        {experience.name}
      </h3>
    </div>

    <span className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
      <Plus size={15} />
    </span>
  </button>
);

export default ExperienceCard;
