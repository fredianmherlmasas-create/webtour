import type { Transition, Variants } from 'framer-motion';
import { tokens } from '../design/tokens';

const { easeOutExpo, duration, stagger } = tokens.motion;

export const ease = easeOutExpo;

export const transition: Transition = {
  duration: duration.normal,
  ease: ease,
};

export const transitionSlow: Transition = {
  duration: duration.slow,
  ease: ease,
};

/** Fade + rise — hero and section entrances */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: duration.normal,
      ease: ease,
      delay: i * stagger,
    },
  }),
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: duration.normal, ease: ease },
  },
};

/** Stagger container for widget grids */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
      delayChildren: 0.1,
    },
  },
};

export const scaleOnHover = {
  whileHover: { scale: 1.02 },
  whileTap: { scale: 0.98 },
  transition: { duration: duration.fast, ease: ease },
};
