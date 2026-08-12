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
 * Cabeçalho padrão das seções: número em bloco + rótulo + título + descrição.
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
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-4">
            {/* Número em bloco sólido, no lugar do texto discreto de antes */}
            <span className="flex h-9 w-9 items-center justify-center border-3 border-ink bg-ink font-heading text-sm text-bone">
              {index}
            </span>

            {/* Barra que "cresce" quando a seção entra na tela */}
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: 0.05, ease: EASE }}
              className="h-1 w-12 origin-left bg-clay"
            />

            <span className="label text-rust">{eyebrow}</span>
          </div>

          <h2 className="mt-5 max-w-2xl text-balance font-heading text-4xl leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
            {title}
          </h2>
        </div>

        {/* Barra de acento à esquerda; o texto fica alinhado à esquerda mesmo
            no desktop — justificado à direita com barra à esquerda fica torto. */}
        {description && (
          <p className="max-w-sm border-l-4 border-clay pl-4 text-[15px] leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </Reveal>
  );
}
