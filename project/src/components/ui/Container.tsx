import React from 'react';
import { cn } from '../../lib/cn';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: 'default' | 'narrow' | 'wide';
}

const sizes = {
  narrow: 'max-w-4xl',
  default: 'max-w-7xl',
  wide: 'max-w-[90rem]',
};

const Container: React.FC<ContainerProps> = ({
  children,
  className,
  size = 'default',
}) => (
  <div className={cn(sizes[size], 'mx-auto px-5 sm:px-8 lg:px-12', className)}>
    {children}
  </div>
);

export default Container;
