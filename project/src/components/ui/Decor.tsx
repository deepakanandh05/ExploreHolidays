import React from 'react';
import { cn } from '../../lib/cn';

/**
 * Outlined background motifs, drawn from things that actually appear on these
 * trips — a Tamil Nadu gopuram, a Kerala kettuvallam, the Ghats, Kochi's
 * fishing nets.
 *
 * Rules that keep these from turning into clip art:
 *   · one per page, never two;
 *   · stroke only, no fills, so they read as a watermark rather than an image;
 *   · behind the content and `aria-hidden`, because they carry no meaning;
 *   · hidden below `lg`, where there is no spare margin to put them in.
 */
export type DecorMotif = 'gopuram' | 'houseboat' | 'ghats' | 'fishingNet';

interface DecorProps {
  motif: DecorMotif;
  /** Tailwind position/size classes — where this sits in its section. */
  className?: string;
}

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

/** Tamil Nadu temple tower: stacked tiers, narrowing, with a kalasam on top. */
const Gopuram = () => (
  <svg viewBox="0 0 200 260" {...stroke} aria-hidden>
    {[0, 1, 2, 3, 4].map((i) => {
      const inset = 14 + i * 13;
      const y = 92 - i * 17;
      return (
        <g key={i}>
          <path d={`M${inset} ${y + 17} L${inset + 5} ${y} L${200 - inset - 5} ${y} L${200 - inset} ${y + 17} Z`} />
          <path d={`M${inset + 3} ${y + 8.5} L${200 - inset - 3} ${y + 8.5}`} opacity={0.5} />
        </g>
      );
    })}
    {/* Base storey and doorway */}
    <path d="M14 109 L14 240 L186 240 L186 109" />
    <path d="M78 240 L78 168 Q100 146 122 168 L122 240" />
    <path d="M14 132 L186 132" opacity={0.45} />
    <path d="M14 240 L4 252 L196 252 L186 240" />
    {/* Kalasam finial */}
    <path d="M100 24 L100 8" />
    <path d="M92 24 Q100 12 108 24 Z" />
    <path d="M88 24 L112 24" />
  </svg>
);

/** Kerala kettuvallam — the arched cane roof is the whole silhouette. */
const Houseboat = () => (
  <svg viewBox="0 0 300 150" {...stroke} aria-hidden>
    <path d="M26 104 Q150 132 274 104 L262 118 Q150 146 38 118 Z" />
    <path d="M44 104 L44 74 Q150 44 256 74 L256 104" />
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M${72 + i * 52} ${100 - i * 0} L${72 + i * 52} 72`} opacity={0.4} />
    ))}
    <path d="M44 88 Q150 60 256 88" opacity={0.5} />
    {/* Water */}
    <path d="M8 132 Q46 124 84 132 T160 132 T236 132 T292 132" opacity={0.45} />
  </svg>
);

/** Layered Western Ghats ridgelines with mist between them. */
const Ghats = () => (
  <svg viewBox="0 0 320 160" {...stroke} aria-hidden>
    <path d="M4 122 L62 58 L104 96 L146 44 L206 110 L248 78 L316 130" />
    <path d="M4 140 L70 96 L128 128 L184 88 L242 124 L316 92" opacity={0.6} />
    <path d="M40 84 Q62 76 84 84" opacity={0.4} />
    <path d="M170 70 Q196 60 222 70" opacity={0.4} />
    <circle cx="252" cy="36" r="15" opacity={0.5} />
  </svg>
);

/** Kochi's cantilevered Chinese fishing nets. */
const FishingNet = () => (
  <svg viewBox="0 0 260 190" {...stroke} aria-hidden>
    <path d="M40 168 L40 96 L150 40" />
    <path d="M40 96 L14 60" />
    <path d="M150 40 L212 88" />
    <path d="M212 88 L168 150 L124 116 Z" />
    <path d="M212 88 L124 116" opacity={0.45} />
    <path d="M168 150 L150 40" opacity={0.3} />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${52 + i * 12} 168 L${52 + i * 12} ${120 + i * 6}`} opacity={0.35} />
    ))}
    <path d="M4 176 Q50 168 96 176 T188 176 T256 176" opacity={0.45} />
  </svg>
);

const motifs: Record<DecorMotif, React.FC> = {
  gopuram: Gopuram,
  houseboat: Houseboat,
  ghats: Ghats,
  fishingNet: FishingNet,
};

const Decor: React.FC<DecorProps> = ({ motif, className }) => {
  const Motif = motifs[motif];
  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute hidden select-none text-ink/[0.07] lg:block',
        className
      )}
    >
      <Motif />
    </div>
  );
};

export default Decor;
