import React from 'react';

/**
 * Slow-drifting colour blobs sitting behind a section. Purely decorative —
 * this is the main device stopping the light sections reading as flat.
 */
const Blobs: React.FC<{ variant?: 'warm' | 'cool' | 'mixed' }> = ({
  variant = 'warm',
}) => {
  // Kept deliberately faint. At the strength these started out, the gold and
  // coral read as a peach wash across the whole section rather than as a
  // subtle lift off flat white.
  const palette =
    variant === 'cool'
      ? ['bg-teal/10', 'bg-brand/10']
      : variant === 'mixed'
        ? ['bg-brand/12', 'bg-accent/8', 'bg-teal/8']
        : ['bg-brand/12', 'bg-accent/8'];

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
