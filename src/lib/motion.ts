import type { Variants } from 'framer-motion';

/**
 * Reusable scroll-reveal variants. Components use these with
 * `whileInView` so animation logic lives in one place, not scattered
 * across every section. Reduced-motion users are handled globally in
 * index.css, and Framer also honours the OS setting.
 */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6 } },
};

/** Parent container that staggers its children's reveals. */
export const stagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

/** Shared viewport config so reveals fire once, a little early. */
export const viewportOnce = { once: true, amount: 0.2 } as const;
