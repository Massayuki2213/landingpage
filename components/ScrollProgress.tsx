"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Fina barra no topo da página que mostra o quanto já foi rolado.
 * Dá noção de "onde estou" na narrativa da landing.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-accent-blue via-accent-indigo to-accent-purple"
    />
  );
}
