"use client";

import { motion } from "framer-motion";
import { EASE } from "./Reveal";

type Props = {
  /** Texto puro — é quebrado em palavras para animar uma a uma. */
  text: string;
  /** Palavras que recebem o gradiente (pontuação é ignorada na comparação). */
  highlight?: string[];
  /** Atraso em segundos antes da primeira palavra. */
  delay?: number;
  className?: string;
};

/** Remove pontuação para comparar com a lista de `highlight`. */
const clean = (word: string) => word.replace(/[.,;:!?—]/g, "").toLowerCase();

/**
 * Revela um texto palavra por palavra quando entra na viewport: cada
 * palavra sobe de trás de uma máscara, como uma cortina.
 * Use dentro do seu próprio <h2>/<p> — este componente é um <span>.
 */
export default function RevealWords({
  text,
  highlight = [],
  delay = 0,
  className,
}: Props) {
  const words = text.split(" ");
  const marked = highlight.map(clean);

  return (
    <motion.span
      className={className}
      aria-label={text}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.045, delayChildren: delay },
        },
      }}
    >
      {words.map((word, i) => (
        // O wrapper corta a palavra. O `overflow-hidden` corta na borda do
        // padding, então o padding-bottom (anulado pela margem negativa)
        // devolve espaço para as descidas de g, p, q, y — que com
        // entrelinha apertada estouram a caixa de linha e ficariam cortadas.
        <span
          key={`${word}-${i}`}
          aria-hidden
          className="inline-block overflow-hidden pb-[0.3em] -mb-[0.3em]"
        >
          <motion.span
            // `.mark` é um bloco de cor sólida atrás da palavra. Como o texto
            // não é mais pintado por background-clip, as descidas (g, p, y)
            // aparecem normalmente e não precisam de compensação aqui — só
            // o wrapper acima é que ainda precisa, por causa do recorte.
            className={`inline-block ${
              marked.includes(clean(word)) ? "mark" : ""
            }`}
            variants={{
              // 140% (e não 110%) para a palavra começar abaixo do padding extra.
              hidden: { y: "140%", opacity: 0 },
              visible: {
                y: "0%",
                opacity: 1,
                transition: { duration: 0.75, ease: EASE },
              },
            }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
