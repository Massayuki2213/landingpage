"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import Reveal, { EASE } from "./Reveal";

type Props = {
  /** Número da seção, ex. "02" — ajuda o visitante a se localizar. */
  index: string;
  /** Rótulo curto acima do título, ex. "Processo". */
  eyebrow: string;
  title: ReactNode;
  /** Frase de apoio à direita (desktop) explicando a seção. */
  description?: ReactNode;
  className?: string;
};

/**
 * Cabeçalho padrão das seções: número + rótulo + título + descrição.
 * Usar o mesmo componente em todas as seções mantém o ritmo da página.
 */
export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className,
}: Props) {
  return (
    <Reveal className={className}>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs tracking-[0.25em] text-white/30">
              {index}
            </span>
            {/* Traço que "cresce" quando a seção entra na tela */}
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
              className="h-px w-10 origin-left bg-gradient-to-r from-accent-purple to-transparent"
            />
            <span className="text-sm font-medium uppercase tracking-widest text-accent-purple">
              {eyebrow}
            </span>
          </div>

          <h2 className="mt-4 max-w-2xl text-balance text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            {title}
          </h2>
        </div>

        {description && (
          <p className="max-w-sm text-white/50 md:text-right">{description}</p>
        )}
      </div>
    </Reveal>
  );
}
