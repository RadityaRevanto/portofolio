import type { MotionProps } from "framer-motion";

export const sectionReveal = {
  initial: { opacity: 0.55, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -48px 0px" },
  transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
} satisfies MotionProps;

export function itemReveal(index: number) {
  return {
    ...sectionReveal,
    initial: { opacity: 0, y: 16 },
    transition: { ...sectionReveal.transition, delay: index * 0.16 },
  } satisfies MotionProps;
}
