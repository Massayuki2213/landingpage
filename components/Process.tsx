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
    <section id="processo" className="border-b-4 border-ink py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow="Processo"
          title="Como funciona, do primeiro oi ao sistema no ar"
          description="Três etapas, sem mistério. Você sabe o que esperar e quando esperar."
        />

        <div ref={ref} className="relative mt-16">
          {/* Trilho vertical (mobile) */}
          <div className="absolute bottom-8 left-7 top-8 w-1 bg-ink/15 md:hidden">
            <motion.div
              style={{ scaleY: progress }}
              className="h-full w-full origin-top bg-clay"
            />
          </div>

          {/* Trilho horizontal (desktop) */}
          <div className="absolute inset-x-0 top-7 hidden h-1 bg-ink/15 md:block">
            <motion.div
              style={{ scaleX: progress }}
              className="h-full w-full origin-left bg-clay"
            />
          </div>

          <Stagger className="grid gap-12 md:grid-cols-3 md:gap-10" gap={0.1}>
            {site.process.map((step, i) => (
              <StaggerItem key={step.title}>
                <div className="flex gap-6 md:block">
                  {/* Número em bloco sólido — o fundo opaco corta o trilho */}
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center border-4 border-ink bg-ink font-heading text-lg text-bone">
                    {String(i + 1).padStart(2, "0")}
                  </div>

                  <div className="pt-1 md:mt-7 md:pt-0">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-heading text-2xl leading-none">
                        {step.title}
                      </h3>
                      <span className="label border-3 border-ink bg-sand px-2.5 py-1">
                        {step.duration}
                      </span>
                    </div>
                    <p className="mt-4 max-w-sm text-[15px] leading-[1.55]">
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
