"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { site } from "@/data/site";
import { projects } from "@/data/projects";
import { ArrowUpRight } from "./icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");

    const form = e.currentTarget;
    const payload = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      project: (form.elements.namedItem("project") as HTMLSelectElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement)
        .value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Não foi possível enviar.");
      }
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Erro inesperado.");
    }
  }

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-white/30 focus:bg-white/10";
  const labelClass = "mb-2 block text-xs font-medium text-white/50";

  return (
    <section id="contato" className="relative py-28 sm:py-36">
      <div className="container-x">
        <SectionHeading
          index="04"
          eyebrow="Contato"
          title="Vamos conversar sobre o seu projeto"
          description="Respondo em até um dia útil. Sem compromisso e sem proposta genérica."
          className="mb-14"
        />

        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 px-6 py-14 ring-soft sm:px-12 sm:py-16 lg:px-16">
            {/* Aurora dentro do card */}
            <div className="pointer-events-none absolute inset-0 -z-10">
              <div className="animate-aurora-1 absolute -left-10 top-0 h-72 w-72 rounded-full bg-accent-indigo/40 blur-[100px]" />
              <div className="animate-aurora-2 absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-accent-purple/40 blur-[100px]" />
            </div>

            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              {/* Texto */}
              <div className="flex flex-col justify-center">
                <h3 className="max-w-md text-balance text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl">
                  Gostou de algum projeto?
                </h3>
                <p className="mt-5 max-w-md leading-relaxed text-white/55">
                  Me conta o que você precisa. Posso adaptar um dos projetos do
                  mural pra você ou construir algo do zero.
                </p>

                {/* O que acontece depois que a pessoa envia */}
                <ul className="mt-7 flex flex-col gap-3">
                  {[
                    "Você descreve o problema em duas linhas",
                    "Eu respondo com escopo, prazo e faixa de preço",
                    "Se fizer sentido, marcamos uma call",
                  ].map((item, i) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-white/60"
                    >
                      <span className="mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/15 font-mono text-[10px] text-white/50">
                        {i + 1}
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <a
                  href={`mailto:${site.email}`}
                  className="mt-7 inline-flex w-fit items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
                >
                  ou e-mail direto: {site.email}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Formulário */}
              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-10 text-center"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-blue/20 text-2xl">
                    ✓
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-white">
                    Mensagem enviada!
                  </h3>
                  <p className="mt-2 text-sm text-white/55">
                    Obrigado pelo interesse. Em breve entro em contato.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-6 text-sm text-white/60 underline-offset-4 hover:text-white hover:underline"
                  >
                    Enviar outra mensagem
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className={labelClass}>
                        Nome
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="Como posso te chamar"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className={labelClass}>
                        E-mail
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="voce@empresa.com"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="project" className={labelClass}>
                      Projeto de interesse{" "}
                      <span className="text-white/30">(opcional)</span>
                    </label>
                    <select
                      id="project"
                      name="project"
                      defaultValue=""
                      className={inputClass}
                    >
                      <option value="" className="bg-ink-800">
                        Selecione um projeto do mural
                      </option>
                      {projects.map((p) => (
                        <option
                          key={p.id}
                          value={p.title}
                          className="bg-ink-800"
                        >
                          {p.title}
                        </option>
                      ))}
                      <option value="Outro / do zero" className="bg-ink-800">
                        Outro / algo do zero
                      </option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className={labelClass}>
                      Mensagem
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      placeholder="Conte um pouco sobre o que você precisa..."
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {status === "error" && (
                    <p className="text-sm text-accent-pink">{error}</p>
                  )}

                  <motion.button
                    type="submit"
                    disabled={status === "loading"}
                    whileHover={{ scale: status === "loading" ? 1 : 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="sheen mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-ink-950 disabled:opacity-60"
                  >
                    {status === "loading" ? "Enviando..." : "Enviar mensagem"}
                    {status !== "loading" && (
                      <ArrowUpRight className="h-4 w-4" />
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
