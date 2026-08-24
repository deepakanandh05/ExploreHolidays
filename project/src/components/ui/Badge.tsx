import React from 'react';
import { cn } from '../../lib/cn';

interface BadgeProps {
  children: React.ReactNode;
  tone?: 'accent' | 'forest' | 'light' | 'outline';
  className?: string;
}

const tones = {
  accent: 'bg-terracotta text-white',
  forest: 'bg-forest text-white',
  light: 'bg-white/90 text-forest backdrop-blur-sm',
  outline: 'border border-stone text-slate bg-transparent',
};

const Badge: React.FC<BadgeProps> = ({
  children,
  tone = 'accent',
  className,
}) => (
  <span
    className={cn(
      'inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1 text-[11px] font-medium uppercase tracking-eyebrow',
      tones[tone],
      className
    )}
  >
    {children}
  </span>
);

export default Badge;
