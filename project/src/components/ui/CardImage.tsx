import React from 'react';
import { cn } from '../../lib/cn';
import SmartImage from './SmartImage';

interface CardImageProps {
  src: string;
  alt: string;
  ratio?: string;
  className?: string;
  imageClassName?: string;
  eager?: boolean;
  children?: React.ReactNode;
}

const CardImage: React.FC<CardImageProps> = ({
  src,
  alt,
  ratio = 'aspect-[4/3]',
  className,
  imageClassName,
  eager,
  children,
}) => (
  <div
    className={cn(
      'relative overflow-hidden rounded-md border border-stone/70',
      ratio,
      className
    )}
  >
    <SmartImage
      src={src}
      alt={alt}
      eager={eager}
      wrapperClassName="h-full w-full"
      className={cn(
        'transition-transform duration-[900ms] ease-out',
        imageClassName
      )}
    />
    {children}
  </div>
);

export default CardImage;
