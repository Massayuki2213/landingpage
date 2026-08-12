"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { site } from "@/data/site";
import { ArrowDown } from "./icons";
import Counter from "./Counter";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  // Parallax discreto: no brutalismo o movimento é comedido, não flutuante.
  const contentY = useTransform(scrollY, [0, 600], [0, 60]);

  const lines = site.heroTitle.split("\n");

  return (
    <section
      ref={ref}
      id="top"
      className="border-b-4 border-ink pt-32 sm:pt-36"
    >
      <div className="container-x pb-16 pt-8 sm:pb-20">
        <motion.div
          style={{ y: contentY }}
          className="grid items-end gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16"
        >
          {/* Coluna do texto */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="label inline-block border-3 border-ink bg-moss px-3 py-1.5 text-bone"
            >
              {site.role}
            </motion.div>

            <h1 className="mt-6 font-heading text-[clamp(2.75rem,7.4vw,6.5rem)] leading-[0.95] tracking-tight">
              {lines.map((line, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.08 + i * 0.08,
                    ease: [0.2, 0.9, 0.3, 1],
                  }}
                  className="block"
                >
                  {/* A última linha ganha o marca-texto sólido, no lugar
                      do antigo gradiente animado. */}
                  {i === lines.length - 1 ? (
                    <span className="mark">{line}</span>
                  ) : (
                    line
                  )}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.3 }}
              className="mt-8 max-w-[52ch] text-[19px] leading-[1.5]"
            >
              {site.heroSubtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.4 }}
              className="mt-9 flex flex-wrap gap-4"
            >
              <a
                href="#projetos"
                className="press label inline-flex items-center gap-2 border-3 border-ink bg-ink px-6 py-4 text-bone shadow-brut-clay"
              >
                Ver o mural
                <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${site.email}`}
                className="press label inline-flex items-center gap-2 border-3 border-ink bg-bone px-6 py-4 text-ink shadow-brut"
              >
                Entrar em contato
              </a>
            </motion.div>

            {/* O que eu faço — blocos, não pílulas */}
            <div className="mt-9 flex flex-wrap gap-2">
              {site.services.map((service, i) => (
                <motion.span
                  key={service}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.5 + i * 0.05 }}
                  className="border-3 border-ink bg-sand px-3 py-1.5 text-xs font-bold"
                >
                  {service}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Grid de números — as divisórias são as próprias bordas, sem gap */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="grid grid-cols-2 border-4 border-ink shadow-brut-lg"
          >
            {site.stats.map((stat, i) => {
              // Xadrez de fundos, como no exemplo: creme, areia, oliva, creme.
              const fills = ["bg-bone", "bg-sand", "bg-moss text-bone", "bg-bone"];
              return (
                <div
                  key={stat.label}
                  className={`p-6 ${fills[i % fills.length]} ${
                    i % 2 === 0 ? "border-r-4 border-ink" : ""
                  } ${i < 2 ? "border-b-4 border-ink" : ""}`}
                >
                  <div className="font-heading text-4xl leading-none sm:text-5xl">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="label mt-2">{stat.label}</div>
                </div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
