import React, { useId } from 'react';

type Props = {
  className?: string;
  /** Draw the black rounded tile behind the artwork. Off = art only. */
  tile?: boolean;
  /** Corner radius of the tile, in viewBox units (96 = full circle). */
  radius?: number;
  /** Hide from screen readers — set when a wordmark beside it already names the brand. */
  decorative?: boolean;
};

/**
 * The ExploreKey mark: gold gradient peaks, a low sun and the sweeping valley
 * line, sitting on the brand's near-black tile.
 *
 * Square 96x96 viewBox so the same artwork works at 24px in the header, at
 * 56px in the footer and as the favicon / app icon without re-cropping.
 * Artwork is kept inside a 10-unit safe margin so the rounded corners never
 * clip a peak.
 */
const LogoMark: React.FC<Props> = ({
  className,
  tile = true,
  radius = 22,
  decorative,
}) => {
  const uid = useId().replace(/:/g, '');
  const gold = `ek-gold-${uid}`;
  const goldSoft = `ek-gold-soft-${uid}`;

  return (
    <svg
      viewBox="0 0 96 96"
      className={className}
      {...(decorative
        ? { 'aria-hidden': true, focusable: false }
        : { role: 'img', 'aria-label': 'ExploreKey Holidays' })}
    >
      <defs>
        {/* Deep amber at the edges, bright yellow through the middle —
            sampled from the brand palette (brand.600 -> brand.400). */}
        <linearGradient id={gold} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#DB8E0F" />
          <stop offset="40%" stopColor="#F5A524" />
          <stop offset="72%" stopColor="#FFD74A" />
          <stop offset="100%" stopColor="#F0A11C" />
        </linearGradient>

        {/* Same ramp, dimmed — used for the receding back peak so the two
            ridges stay readable at 24px instead of merging into one blob. */}
        <linearGradient id={goldSoft} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#A86A08" />
          <stop offset="55%" stopColor="#DB8E0F" />
          <stop offset="100%" stopColor="#C07E0C" />
        </linearGradient>
      </defs>

      {tile && <rect width="96" height="96" rx={radius} fill="#12100E" />}

      {/* Sun, low behind the far ridge */}
      <circle cx="68" cy="26" r="7.5" fill={`url(#${gold})`} opacity="0.9" />

      {/* Back ridge */}
      <path d="M50 64 L67 36 L74 47 L79 41 L90 64 Z" fill={`url(#${goldSoft})`} />

      {/* Front peak with its snow shoulder */}
      <path d="M6 64 L30 24 L42 43 L47 36 L62 64 Z" fill={`url(#${gold})`} />

      {/* Valley sweep */}
      <path
        d="M6 68 C22 60 38 76 54 69 C66 64 76 64 90 68 L90 74 C76 70 66 70 55 75 C38 83 22 67 6 76 Z"
        fill={`url(#${gold})`}
      />
    </svg>
  );
};

export default LogoMark;
