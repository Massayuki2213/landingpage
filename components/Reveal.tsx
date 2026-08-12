"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Curva de saída do site. No brutalismo o movimento é seco: acelera forte
 * e para, sem o "flutuar" longo da curva anterior ([0.22, 1, 0.36, 1]).
 */
export const EASE: [number, number, number, number] = [0.2, 0.9, 0.3, 1];

/** Margem de disparo: a animação começa um pouco antes de entrar na tela. */
const VIEWPORT = { once: true, margin: "-80px" } as const;

type Direction = "up" | "down" | "left" | "right" | "none";

const AXIS: Record<Direction, { x: number; y: number }> = {
  up: { x: 0, y: 1 },
  down: { x: 0, y: -1 },
  left: { x: 1, y: 0 },
  right: { x: -1, y: 0 },
  none: { x: 0, y: 0 },
};

type RevealProps = {
  children: ReactNode;
  /** Atraso em segundos antes de iniciar a animação. */
  delay?: number;
  /** Distância (px) percorrida na entrada. */
  distance?: number;
  /** De qual lado o elemento entra. */
  direction?: Direction;
  /** Alias legado de `distance`. */
  y?: number;
  className?: string;
};

/**
 * Envolve qualquer conteúdo com uma animação de "scroll reveal":
 * o elemento entra deslizando e desfocando quando aparece na viewport.
 */
export default function Reveal({
  children,
  delay = 0,
  distance,
  direction = "up",
  y = 28,
  className,
}: RevealProps) {
  const offset = distance ?? y;
  const axis = AXIS[direction];

  // Sem desfoque: brutalismo não borra. O elemento desliza e chega inteiro.
  const variants: Variants = {
    hidden: {
      opacity: 0,
      x: axis.x * offset,
      y: axis.y * offset,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.5, delay, ease: EASE },
    },
  };

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
    >
      {children}
    </motion.div>
  );
}

type StaggerProps = {
  children: ReactNode;
  className?: string;
  /** Atraso antes do primeiro filho entrar. */
  delay?: number;
  /** Intervalo (s) entre a entrada de cada filho. */
  gap?: number;
};

/**
 * Container que revela os filhos em cascata conforme entra na viewport.
 * Cada filho precisa ser um `<StaggerItem>` para herdar as variantes.
 */
export function Stagger({
  children,
  className,
  delay = 0,
  gap = 0.08,
}: StaggerProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: gap, delayChildren: delay } },
      }}
    >
      {children}
    </motion.div>
  );
}

/** Filho de `<Stagger>`: entra subindo e desfocando na sua vez. */
export function StaggerItem({
  children,
  className,
  distance = 24,
}: {
  children: ReactNode;
  className?: string;
  distance?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: distance },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.45, ease: EASE },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
