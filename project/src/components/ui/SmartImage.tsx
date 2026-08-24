import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { cn } from '../../lib/cn';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  /** Applied to the wrapper — put aspect / arch / rounding here. */
  wrapperClassName?: string;
  eager?: boolean;
}

/**
 * Every image on this site is a remote URL from a third-party CDN, several of
 * which hotlink-block. This wraps the skeleton + failure state so a dead URL
 * degrades to a labelled placeholder instead of a broken-image icon.
 */
const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className,
  wrapperClassName,
  eager = false,
}) => {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>(
    'loading'
  );

  // Only default to `relative` when the caller hasn't set its own position.
  // Tailwind emits `.relative` after `.absolute`, so a caller passing
  // "absolute inset-0" would otherwise silently lose to the default.
  const hasOwnPosition = /(^|\s)(absolute|fixed|sticky|static)(\s|$)/.test(
    wrapperClassName ?? ''
  );

  return (
    <div
      className={cn(
        !hasOwnPosition && 'relative',
        'overflow-hidden bg-forest-50',
        wrapperClassName
      )}
    >
      {status === 'loading' && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-stone/60 to-forest-50" />
      )}

      {status === 'error' ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-forest-50 px-4 text-center">
          <ImageOff size={22} className="text-forest/30" />
          <span className="text-[11px] font-medium uppercase tracking-eyebrow text-forest/40">
            {alt}
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={cn(
            'img-vivid h-full w-full object-cover transition-opacity duration-700',
            status === 'loaded' ? 'opacity-100' : 'opacity-0',
            className
          )}
        />
      )}
    </div>
  );
};

export default SmartImage;
