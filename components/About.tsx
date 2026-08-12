"use client";

import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import RevealWords from "./RevealWords";

/*
 * NOTA DE MIGRAÇÃO (fase 3 de 7): as estatísticas e os chips de serviços
 * saíram daqui — foram para o hero, seguindo o layout de referência. Esta
 * seção recebe a linha do tempo na fase 5, que preenche a coluna vazia.
 */
export default function About() {
  return (
    <section id="sobre" className="border-b-4 border-ink bg-sand py-24 sm:py-32">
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

        <Reveal>
          <div className="mt-14 max-w-3xl border-l-4 border-ink pl-6 sm:pl-8">
            <p className="text-[17px] leading-[1.6]">
              Sou desenvolvedor full-stack e cuido do produto de ponta a ponta:
              entendo a operação, desenho a interface e escrevo o código que faz
              aquilo rodar em produção.
            </p>
            <p className="mt-4 text-[17px] leading-[1.6]">
              Na prática, isso vira ERP para loja física, plataforma B2B de
              pedidos, automação com IA — sistemas que gente de verdade usa todo
              dia, não demonstrações bonitas.
            </p>
            <p className="mt-4 text-[17px] leading-[1.6]">
              Este mural reúne parte dessa jornada: do primeiro rascunho ao
              produto no ar.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
