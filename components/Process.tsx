"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { site } from "@/data/site";
import SectionHeading from "./SectionHeading";
import { Stagger, StaggerItem } from "./Reveal";

/**
 * "Como funciona": os passos do trabalho, com um trilho que se preenche
 * conforme a pessoa rola a página (vertical no mobile, horizontal no desktop).
 */
export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 65%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <section id="processo" className="relative py-28 sm:py-36">
      {/* Brilho de fundo bem sutil */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[26rem] w-[26rem] -translate-x-1/2 rounded-full bg-accent-blue/10 blur-[150px]" />

      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow="Processo"
          title="Como funciona, do primeiro oi ao sistema no ar"
          description="Três etapas, sem mistério. Você sabe o que esperar e quando esperar."
        />

        <div ref={ref} className="relative mt-16">
          {/* Trilho vertical (mobile) */}
          <div className="absolute bottom-8 left-7 top-8 w-px bg-white/10 md:hidden">
            <motion.div
              style={{ scaleY: progress }}
              className="h-full w-full origin-top bg-gradient-to-b from-accent-blue via-accent-indigo to-accent-purple"
            />
          </div>

          {/* Trilho horizontal (desktop) */}
          <div className="absolute inset-x-0 top-7 hidden h-px bg-white/10 md:block">
            <motion.div
              style={{ scaleX: progress }}
              className="h-full w-full origin-left bg-gradient-to-r from-accent-blue via-accent-indigo to-accent-purple"
            />
          </div>

          <Stagger className="grid gap-12 md:grid-cols-3 md:gap-10" gap={0.14}>
            {site.process.map((step, i) => (
              <StaggerItem key={step.title}>
                <div className="flex gap-6 md:block">
                  {/* Número — o fundo sólido "corta" o trilho por baixo */}
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/10 bg-ink-900 font-mono text-sm text-white/80">
                    {String(i + 1).padStart(2, "0")}
                  </div>

                  <div className="pt-2 md:mt-7 md:pt-0">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-xl font-semibold tracking-tight text-white">
                        {step.title}
                      </h3>
                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/50">
                        {step.duration}
                      </span>
                    </div>
                    <p className="mt-3 max-w-sm leading-relaxed text-white/55">
                      {step.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
