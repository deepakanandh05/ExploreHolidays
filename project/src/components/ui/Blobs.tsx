import React from 'react';

/**
 * Slow-drifting colour blobs sitting behind a section. Purely decorative —
 * this is the main device stopping the light sections reading as flat.
 */
const Blobs: React.FC<{ variant?: 'warm' | 'cool' | 'mixed' }> = ({
  variant = 'warm',
}) => {
  // Kept deliberately faint. At the strength these started out, the greens
  // read as a wash across the whole section rather than as a subtle lift off
  // flat white. `leaf` rather than `brand` in the warm mix — the deep canopy
  // green blurs to a grey-green smudge, the bright one stays a tint.
  const palette =
    variant === 'cool'
      ? ['bg-teal/10', 'bg-leaf/12']
      : variant === 'mixed'
        ? ['bg-leaf/14', 'bg-accent/8', 'bg-teal/8']
        : ['bg-leaf/14', 'bg-accent/8'];

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <span
        className={`blob ${palette[0]} -left-24 -top-24 h-[26rem] w-[26rem] animate-blob`}
      />
      <span
        className={`blob ${palette[1]} -right-20 top-1/3 h-[22rem] w-[22rem] animate-blob`}
        style={{ animationDelay: '-6s' }}
      />
      {palette[2] && (
        <span
          className={`blob ${palette[2]} bottom-0 left-1/3 h-[18rem] w-[18rem] animate-blob`}
          style={{ animationDelay: '-12s' }}
        />
      )}
    </div>
  );
};

export default Blobs;
