import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/cn';

type Variant = 'primary' | 'accent' | 'outline' | 'ghost' | 'light';
type Size = 'sm' | 'md' | 'lg';

interface BaseProps {
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  fullWidth?: boolean;
}

interface ButtonAsButton extends BaseProps {
  to?: undefined;
  href?: undefined;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

interface ButtonAsLink extends BaseProps {
  to: string;
  href?: undefined;
}

interface ButtonAsAnchor extends BaseProps {
  href: string;
  to?: undefined;
  target?: string;
  rel?: string;
}

type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

const variants: Record<Variant, string> = {
  primary:
    'bg-forest text-white hover:bg-forest-600 focus-visible:outline-forest',
  accent:
    'bg-terracotta text-white hover:bg-terracotta-600 focus-visible:outline-terracotta',
  outline:
    'border border-forest/25 text-forest bg-transparent hover:border-forest hover:bg-forest/5 focus-visible:outline-forest',
  ghost: 'text-forest hover:bg-forest/5 focus-visible:outline-forest',
  light:
    'border border-white/40 text-white bg-white/5 backdrop-blur-sm hover:bg-white hover:text-forest focus-visible:outline-white',
};

const sizes: Record<Size, string> = {
  sm: 'px-4 py-2 text-[13px]',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
};

const base =
  'inline-flex items-center justify-center gap-2 rounded-sm font-medium tracking-tight transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none';

const Button: React.FC<ButtonProps> = (props) => {
  const {
    children,
    variant = 'primary',
    size = 'md',
    className,
    fullWidth,
  } = props;

  const classes = cn(
    base,
    variants[variant],
    sizes[size],
    fullWidth && 'w-full',
    className
  );

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={classes}>
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href) {
    return (
      <a
        href={props.href}
        target={props.target}
        rel={props.rel ?? (props.target === '_blank' ? 'noreferrer' : undefined)}
        className={classes}
      >
        {children}
      </a>
    );
  }

  const { onClick, type = 'button', disabled } = props as ButtonAsButton;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      {children}
    </button>
  );
};

export default Button;
