"use client";

import { site } from "@/data/site";
import SectionHeading from "./SectionHeading";
import Reveal, { Stagger, StaggerItem } from "./Reveal";
import RevealWords from "./RevealWords";

export default function About() {
  return (
    <section id="sobre" className="border-b-4 border-ink bg-sand py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          index="04"
          eyebrow="Sobre"
          title={
            <RevealWords
              text="Engenharia e design no mesmo lugar."
              highlight={["design"]}
            />
          }
          description="Um pouco de contexto sobre quem está do outro lado do projeto."
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-16">
          <Reveal>
            <div className="border-l-4 border-ink pl-6">
              <p className="text-[17px] leading-[1.6]">
                Sou desenvolvedor full-stack e cuido do produto de ponta a
                ponta: entendo a operação, desenho a interface e escrevo o
                código que faz aquilo rodar em produção.
              </p>
              <p className="mt-4 text-[17px] leading-[1.6]">
                Na prática, isso vira ERP para loja física, plataforma B2B de
                pedidos, automação com IA — sistemas que gente de verdade usa
                todo dia, não demonstrações bonitas.
              </p>
              <p className="mt-4 text-[17px] leading-[1.6]">
                Este mural reúne parte dessa jornada: do primeiro rascunho ao
                produto no ar.
              </p>
            </div>
          </Reveal>

          {/* Ferramentas: bloco escuro, as divisórias são as próprias bordas */}
          <Reveal delay={0.1}>
            <div className="border-4 border-ink bg-ink text-bone shadow-brut-lg">
              <div className="border-b-4 border-ink bg-clay px-6 py-3">
                <span className="label">Ferramentas do dia a dia</span>
              </div>
              <Stagger className="grid grid-cols-2 sm:grid-cols-3" gap={0.04}>
                {site.stack.map((tech, i) => (
                  <StaggerItem
                    key={tech}
                    distance={10}
                    className="border-b-2 border-r-2 border-slate"
                  >
                    <div className="px-4 py-4 text-[13px] font-bold uppercase tracking-[0.06em]">
                      {tech}
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
