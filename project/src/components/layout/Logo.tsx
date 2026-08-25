import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/cn';
import { site } from '../../data/site';

type Props = {
  /** Set on dark surfaces (footer, overlay nav) so the mark gets its disc. */
  inverted?: boolean;
  className?: string;
};

/**
 * The Greentree lockup — the logo artwork on its own.
 *
 * The badge already contains the wordmark ("Greentree / HOLIDAYS") and the
 * strapline, so there is no separate type beside it; setting the name twice
 * made the header read as a duplicate.
 *
 * The artwork is deep forest green with a transparent ground, which is exactly
 * right on the pale surfaces and invisible on the dark ones. On dark it sits
 * on a white disc instead of being recoloured — the badge is a full colour
 * illustration, so a knocked-out mono version would lose the scene.
 */
const Logo: React.FC<Props> = ({ inverted, className }) => (
  <Link
    to="/"
    aria-label={`${site.name} — home`}
    className={cn('group flex shrink-0 items-center', className)}
  >
    <span
      className={cn(
        'block transition-transform duration-300 group-hover:scale-[1.04]',
        inverted && 'rounded-full bg-white p-1.5 shadow-card'
      )}
    >
      <img
        src="/greentree-logo.png"
        alt={site.name}
        width={512}
        height={512}
        className={cn(
          'object-contain',
          inverted ? 'h-[104px] w-[104px]' : 'h-[58px] w-[58px] sm:h-[66px] sm:w-[66px]'
        )}
      />
    </span>
  </Link>
);

export default Logo;
