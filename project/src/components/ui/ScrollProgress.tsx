import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/** Thin brand bar across the top that fills as you scroll the page. */
const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const width = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX: width }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-brand via-accent to-brand"
    />
  );
};

export default ScrollProgress;
