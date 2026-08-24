import React from 'react';
import { cn } from '../../lib/cn';

interface ChipProps {
  active?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
}

const Chip: React.FC<ChipProps> = ({ active, onClick, children, className }) => (
  <button
    type="button"
    onClick={onClick}
    className={cn(
      'rounded-sm border px-5 py-2.5 text-[13px] font-medium transition-all duration-200',
      active
        ? 'border-forest bg-forest text-white'
        : 'border-stone bg-transparent text-slate hover:border-forest/40 hover:text-forest',
      className
    )}
  >
    {children}
  </button>
);

export default Chip;
