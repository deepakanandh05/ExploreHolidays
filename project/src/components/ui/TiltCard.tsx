import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  /** Max rotation in degrees. Keep it subtle — 6–10 reads as depth, 20 reads as broken. */
  strength?: number;
}

/**
 * Pointer-tracked 3D tilt. Disabled on touch devices, where there is no hover
 * and the transform would just fight the scroll.
 */
const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className,
  strength = 7,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springCfg = { stiffness: 260, damping: 22 };
  const rotateX = useSpring(
    useTransform(y, [-0.5, 0.5], [strength, -strength]),
    springCfg
  );
  const rotateY = useSpring(
    useTransform(x, [-0.5, 0.5], [-strength, strength]),
    springCfg
  );

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div ref={ref} className={`persp ${className ?? ''}`}>
      <motion.div
        onPointerMove={handleMove}
        onPointerLeave={reset}
        style={{ rotateX, rotateY }}
        whileHover={{ scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className="preserve-3d h-full"
      >
        {children}
      </motion.div>
    </div>
  );
};

export default TiltCard;
