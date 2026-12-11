import type { ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface DirectionalStepContainerProps {
  stepKey: string;
  direction: number;
  children: ReactNode;
}

export function DirectionalStepContainer({
  stepKey,
  direction,
  children,
}: DirectionalStepContainerProps) {
  return (
    <AnimatePresence mode="wait" custom={direction} initial={false}>
      <DirectionalStepView key={stepKey} direction={direction}>
        {children}
      </DirectionalStepView>
    </AnimatePresence>
  );
}

function DirectionalStepView({
  direction,
  children,
}: {
  direction: number;
  children: ReactNode;
}) {
  const prefersReducedMotion = useReducedMotion();

  const variants = {
    enter: (dir: number) =>
      prefersReducedMotion
        ? { opacity: 0 }
        : { opacity: 0, x: dir >= 0 ? 24 : -24 },
    center: { opacity: 1, x: 0 },
    exit: (dir: number) =>
      prefersReducedMotion
        ? { opacity: 0 }
        : { opacity: 0, x: dir >= 0 ? -24 : 24 },
  };

  return (
    <motion.div
      custom={direction}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{
        duration: prefersReducedMotion ? 0.12 : 0.22,
        ease: 'easeOut',
      }}
    >
      {children}
    </motion.div>
  );
}
