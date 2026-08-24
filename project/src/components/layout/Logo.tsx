import React from 'react';
import { Link } from 'react-router-dom';
import LogoMark from './LogoMark';
import { cn } from '../../lib/cn';

type Props = {
  /** Set on dark surfaces (footer, overlay nav) so the wordmark flips. */
  inverted?: boolean;
  className?: string;
};

/**
 * The full ExploreKey lockup: black tile mark + wordmark.
 *
 * Drawn entirely in SVG/CSS rather than loaded as a bitmap, so it stays sharp
 * on retina, scales with the header, and never flashes a broken image.
 *
 * Colour rules:
 *   "EXPLORE"  ink on light, white on dark
 *   "KEY"      gold — deeper ramp on light so it doesn't wash out on white
 *   "HOLIDAYS" muted, letterspaced, always the quiet half of the lockup
 */
const Logo: React.FC<Props> = ({ inverted, className }) => (
  <Link
    to="/"
    aria-label="ExploreKey Holidays — home"
    className={cn('group flex shrink-0 items-center gap-3', className)}
  >
    <LogoMark
      decorative
      className="h-12 w-12 shrink-0 rounded-md shadow-sm transition-transform duration-300 group-hover:scale-105"
    />

    <span className="leading-none">
      <span
        className={cn(
          'block font-display text-[22px] font-extrabold uppercase tracking-tight',
          inverted ? 'text-white' : 'text-ink'
        )}
      >
        Explore
        <span
          className={
            inverted ? 'text-gradient-gold' : 'text-gradient-gold-deep'
          }
        >
          Key
        </span>
      </span>

      <span
        className={cn(
          'mt-1.5 block text-[10px] font-bold uppercase tracking-[0.34em]',
          inverted ? 'text-white/55' : 'text-muted'
        )}
      >
        Holidays
      </span>
    </span>
  </Link>
);

export default Logo;
