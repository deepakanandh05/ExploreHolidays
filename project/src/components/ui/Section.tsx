import React from 'react';
import { cn } from '../../lib/cn';
import Container from './Container';
import Blobs from './Blobs';

interface SectionProps {
  children: React.ReactNode;
  /** Surface tone. Alternate white / sand down a page, ink for emphasis bands. */
  tone?: 'white' | 'shell' | 'forest' | 'ink' | 'brand';
  size?: 'default' | 'tight' | 'loose';
  container?: false | 'default' | 'narrow' | 'wide';
  /** Drifting colour blobs behind the content. */
  blobs?: false | 'warm' | 'cool' | 'mixed';
  className?: string;
  id?: string;
}

const tones = {
  white: 'surface-white text-muted',
  shell: 'bg-sand text-muted',
  forest: 'bg-ink text-white/75',
  ink: 'bg-ink text-white/75',
  /* Full-strength brand green. Loud on purpose — one of these per page stops
     the whole site reading as pale-on-pale. */
  brand: 'surface-brand on-dark text-white/80',
};

const sizes = {
  tight: 'py-12 md:py-14',
  default: 'py-16 md:py-20',
  loose: 'py-20 md:py-28',
};

const Section: React.FC<SectionProps> = ({
  children,
  tone = 'white',
  size = 'default',
  container = 'default',
  blobs = false,
  className,
  id,
}) => (
  <section
    id={id}
    className={cn('relative overflow-hidden', tones[tone], sizes[size], className)}
  >
    {blobs && <Blobs variant={blobs} />}

    <div className="relative">
      {container === false ? (
        children
      ) : (
        <Container size={container}>{children}</Container>
      )}
    </div>
  </section>
);

export default Section;
