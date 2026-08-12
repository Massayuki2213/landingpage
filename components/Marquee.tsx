"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { site } from "@/data/site";

/** Mantém `v` dentro do intervalo [min, max), dando a volta nas pontas. */
function wrap(min: number, max: number, v: number) {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
}

/**
 * Faixa horizontal infinita com o stack de tecnologias.
 * A velocidade acompanha o scroll: rolar rápido acelera a faixa e
 * rolar para cima inverte o sentido. O conteúdo é duplicado para o loop.
 */
export default function Marquee() {
  const items = [...site.stack, ...site.stack];
  const reduced = useReducedMotion();

  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], {
    clamp: false,
  });

  // Como o conteúdo está duplicado, dar a volta em -50% é imperceptível.
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduced) return;

    let moveBy = direction.current * -2.4 * (delta / 1000);
    const factor = velocityFactor.get();

    // O sentido do scroll manda no sentido da faixa.
    if (factor < 0) direction.current = -1;
    else if (factor > 0) direction.current = 1;

    moveBy += direction.current * moveBy * factor;
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className="relative overflow-hidden border-y border-white/5 py-6">
      {/* Máscaras laterais para o fade */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-950 to-transparent" />

      <motion.div
        style={{ x }}
        className="flex w-max items-center gap-8 will-change-transform"
      >
        {items.map((tech, i) => (
          <span
            key={`${tech}-${i}`}
            className="flex items-center gap-8 whitespace-nowrap text-lg font-medium text-white/30"
          >
            {tech}
            <span className="h-1 w-1 rounded-full bg-accent-purple/40" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
