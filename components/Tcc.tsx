"use client";

import { tcc } from "@/data/tcc";
import SectionHeading from "./SectionHeading";
import Reveal, { Stagger, StaggerItem } from "./Reveal";
import { ArrowUpRight } from "./icons";

export default function Tcc() {
  return (
    <section id="tcc" className="border-b-4 border-ink bg-sand py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow="TCC"
          title={tcc.titulo}
          description={tcc.subtitulo}
        />

        {/* Ficha: instituição, orientação, período e status */}
        <Reveal delay={0.05}>
          <dl className="mt-12 grid grid-cols-2 border-4 border-ink bg-bone lg:grid-cols-4">
            {[
              { rotulo: "Instituição", valor: tcc.instituicao },
              { rotulo: "Curso", valor: tcc.curso },
              { rotulo: "Orientador", valor: tcc.orientador },
              { rotulo: "Status", valor: `${tcc.status} · ${tcc.periodo}` },
            ].map((item, i) => (
              <div
                key={item.rotulo}
                className={`p-5 ${i < 3 ? "border-r-4 border-ink" : ""} ${
                  i < 2 ? "border-b-4 border-ink lg:border-b-0" : ""
                } ${i === 1 ? "border-r-0 lg:border-r-4" : ""} ${
                  i === 3 ? "border-r-0" : ""
                }`}
              >
                <dt className="label text-rust">{item.rotulo}</dt>
                <dd className="mt-2 text-[15px] font-bold leading-snug">
                  {item.valor}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Problema e objetivo */}
        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <div className="border-l-4 border-ink pl-6">
              <span className="label text-rust">O problema</span>
              <p className="mt-3 text-[17px] leading-[1.6]">{tcc.problema}</p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="border-l-4 border-clay pl-6">
              <span className="label text-rust">O que estamos fazendo</span>
              <p className="mt-3 text-[17px] leading-[1.6]">{tcc.objetivo}</p>
            </div>
          </Reveal>
        </div>

        {/* As duas arquiteturas, lado a lado, com o estágio de cada uma */}
        <Stagger className="mt-14 grid gap-8 lg:grid-cols-2" gap={0.1}>
          {tcc.arquiteturas.map((arq) => (
            <StaggerItem key={arq.nome} className="h-full">
              <div className="flex h-full flex-col border-4 border-ink bg-bone shadow-brut-lg">
                <div
                  className="flex items-center justify-between gap-3 border-b-4 border-ink px-5 py-3"
                  style={{ background: arq.color, color: arq.textColor }}
                >
                  <span className="font-heading text-xl leading-none">
                    {arq.nome}
                  </span>
                  {/* O selo diz em que pé está cada implementação */}
                  <span className="label border-3 border-ink bg-bone px-2.5 py-1 text-ink">
                    {arq.medido ? "✓ " : "· "}
                    {arq.status}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[15px] leading-[1.55]">{arq.descricao}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {arq.stack.map((t) => (
                      <span
                        key={t}
                        className="border-2 border-ink px-2.5 py-1 text-xs font-bold uppercase tracking-[0.06em]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={arq.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="label mt-auto flex items-center justify-between gap-2 border-t-4 border-ink px-5 py-4 transition-colors duration-100 hover:bg-ink hover:text-bone"
                >
                  Ver o repositório
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Metodologia + cenários de carga */}
        <Reveal>
          <div className="mt-14 border-4 border-ink bg-ink text-bone">
            <div className="border-b-4 border-ink bg-clay px-6 py-3">
              <span className="label">Como medimos</span>
            </div>
            <div className="p-6 sm:p-8">
              <p className="max-w-3xl text-[15px] leading-[1.6]">
                {tcc.metodologia}
              </p>
              <div className="mt-6 grid gap-px border-2 border-slate bg-slate sm:grid-cols-3">
                {tcc.cenarios.map((c) => (
                  <div key={c.nome} className="bg-ink p-4">
                    <div className="font-heading text-lg">{c.nome}</div>
                    <div className="label mt-1 text-ember">{c.vus}</div>
                    <div className="mt-2 text-xs text-sage">{c.slo}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Resultados do monolito */}
        <Reveal>
          <div className="mt-14">
            <div className="flex flex-wrap items-baseline gap-3">
              <h3 className="font-heading text-2xl sm:text-3xl">
                Resultados — {tcc.resultados.arquitetura}
              </h3>
              <span className="label text-rust">
                Concorrência × latência
              </span>
            </div>

            {/* A tabela rola sozinha no celular, sem empurrar a página */}
            <div className="mt-6 overflow-x-auto border-4 border-ink bg-bone">
              <table className="w-full min-w-[560px] border-collapse text-left">
                <thead>
                  <tr className="bg-ink text-bone">
                    <th className="label px-5 py-3">Métrica</th>
                    {tcc.resultados.colunas.map((col) => (
                      <th key={col} className="label px-5 py-3 text-right">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tcc.resultados.linhas.map((linha, i) => (
                    <tr
                      key={linha.metrica}
                      className={
                        i < tcc.resultados.linhas.length - 1
                          ? "border-b-2 border-ink"
                          : ""
                      }
                    >
                      <td className="px-5 py-4 text-[15px] font-bold">
                        {linha.metrica}
                      </td>
                      {linha.valores.map((valor, j) => (
                        <td
                          key={j}
                          className={`px-5 py-4 text-right tabular-nums ${
                            linha.destaque
                              ? "font-heading text-lg sm:text-xl"
                              : "text-[15px]"
                          } ${
                            // A última coluna é onde o sistema degrada
                            linha.destaque && j === linha.valores.length - 1
                              ? "text-rust"
                              : ""
                          }`}
                        >
                          {valor}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>

        {/* O achado principal */}
        <Reveal>
          <div className="mt-10 border-4 border-ink bg-clay p-6 text-bone shadow-brut-lg sm:p-8">
            <span className="label">O achado</span>
            <h3 className="mt-3 max-w-2xl text-balance font-heading text-2xl leading-[1.1] sm:text-3xl">
              {tcc.achadoTitulo}
            </h3>
            <p className="mt-4 max-w-3xl text-[15px] leading-[1.6]">
              {tcc.achado}
            </p>
          </div>
        </Reveal>

        {/* Observações de leitura dos números */}
        <Stagger className="mt-10 grid gap-6 md:grid-cols-3" gap={0.08}>
          {tcc.observacoes.map((obs, i) => (
            <StaggerItem key={i}>
              <div className="flex gap-4">
                <span className="font-heading text-2xl leading-none text-clay">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-[15px] leading-[1.55]">{obs}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Status honesto: o que ainda falta */}
        <Reveal>
          <div className="mt-14 border-4 border-dashed border-ink p-6 sm:p-8">
            <span className="label text-rust">Em aberto</span>
            <p className="mt-3 max-w-3xl text-[17px] leading-[1.6]">
              {tcc.pendencia}
            </p>
          </div>
        </Reveal>

        {/* Equipe e ODS */}
        <Reveal>
          <div className="mt-14 grid gap-8 border-t-4 border-ink pt-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <div>
              <span className="label text-rust">Equipe</span>
              <ul className="mt-4 flex flex-col gap-2">
                {tcc.equipe.map((pessoa) => (
                  <li
                    key={pessoa.nome}
                    className="flex flex-wrap items-center gap-3 text-[15px] font-bold"
                  >
                    {pessoa.nome}
                    {pessoa.papel && (
                      <span className="label border-2 border-ink px-2 py-0.5">
                        {pessoa.papel}
                      </span>
                    )}
                  </li>
                ))}
              </ul>

              {/* Só aparece depois que `papel` for preenchido em data/tcc.ts */}
              {tcc.papel && (
                <div className="mt-6 border-l-4 border-clay pl-4">
                  <span className="label text-rust">Minha participação</span>
                  <p className="mt-2 text-[15px] leading-[1.55]">{tcc.papel}</p>
                </div>
              )}
            </div>

            <div>
              <span className="label text-rust">
                Objetivos de Desenvolvimento Sustentável
              </span>
              <ul className="mt-4 flex flex-col gap-2">
                {tcc.ods.map((o) => (
                  <li key={o.numero} className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center border-3 border-ink bg-moss font-heading text-sm text-bone">
                      {o.numero}
                    </span>
                    <span className="text-[15px]">{o.nome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
