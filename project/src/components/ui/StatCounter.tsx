import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

interface StatCounterProps {
  value: number;
  suffix?: string;
  label: string;
}

const StatCounter: React.FC<StatCounterProps> = ({
  value,
  suffix = '',
  label,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const duration = 1400;
    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <div ref={ref} className="text-center md:text-left">
      {/* Solid gold rather than the clipped gradient: background-clip makes the
          glyphs transparent, so an extrusion shadow would show straight through. */}
      <p className="text-3d-gold font-display text-4xl font-extrabold leading-none text-brand sm:text-5xl">
        {display}
        <span className="text-3xl sm:text-4xl">{suffix}</span>
      </p>
      <p className="mt-3 text-[13px] font-bold uppercase tracking-eyebrow text-white/50">
        {label}
      </p>
    </div>
  );
};

export default StatCounter;
