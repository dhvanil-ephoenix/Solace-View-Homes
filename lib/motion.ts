import type { Variants } from "framer-motion";

/** Fade + rise entrance used for every card across the site. */
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

/** Same easing/duration as the rest of the site, staggered by card index. */
export function revealTransition(index = 0) {
  return {
    duration: 0.6,
    delay: index * 0.12,
    ease: [0.16, 1, 0.3, 1] as const,
  };
}

/** Fires once, a little before the card is fully in view. */
export const revealViewport = { once: true, amount: 0.15 } as const;
