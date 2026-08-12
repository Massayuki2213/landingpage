"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { site } from "@/data/site";
import SectionHeading from "./SectionHeading";
import Reveal, { Stagger, StaggerItem } from "./Reveal";
import RevealWords from "./RevealWords";

/** Conta de 0 até `value` quando entra na viewport. */
function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setDisplay(Math.round(eased * value));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <section id="sobre" className="relative py-28 sm:py-36">
      {/* Brilho de fundo */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-indigo/10 blur-[160px]" />

      <div className="container-x">
        <SectionHeading
          index="03"
          eyebrow="Sobre"
          title={
            <RevealWords
              text="Engenharia e design no mesmo lugar."
              highlight={["design"]}
            />
          }
          description="Um pouco de contexto sobre quem está do outro lado do projeto."
        />

        <div className="mt-16 grid items-start gap-16 lg:grid-cols-2">
          <Reveal>
            <div>
              <p className="text-lg leading-relaxed text-white/60">
                Sou desenvolvedor full-stack e cuido do produto de ponta a
                ponta: entendo a operação, desenho a interface e escrevo o
                código que faz aquilo rodar em produção.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-white/60">
                Na prática, isso vira ERP para loja física, plataforma B2B de
                pedidos, automação com IA — sistemas que gente de verdade usa
                todo dia, não demonstrações bonitas.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-white/60">
                Este mural reúne parte dessa jornada: do primeiro rascunho ao
                produto no ar.
              </p>

              {/* O que eu faço, em itens curtos */}
              <Stagger className="mt-8 flex flex-wrap gap-2" gap={0.06}>
                {site.services.map((service) => (
                  <StaggerItem key={service} distance={12}>
                    <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70">
                      {service}
                    </span>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </Reveal>

          <Stagger
            className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10"
            gap={0.1}
          >
            {site.stats.map((stat) => (
              <StaggerItem key={stat.label} className="bg-ink-900">
                <div className="flex flex-col gap-2 p-8">
                  <span className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </span>
                  <span className="text-sm text-white/50">{stat.label}</span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
