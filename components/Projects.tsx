"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import SectionHeading from "./SectionHeading";
import Reveal, { EASE } from "./Reveal";

export default function Projects() {
  // Categorias únicas a partir dos dados, com "Todos" na frente.
  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ["Todos", ...unique].map((name) => ({
      name,
      count:
        name === "Todos"
          ? projects.length
          : projects.filter((p) => p.category === name).length,
    }));
  }, []);

  const [active, setActive] = useState("Todos");

  const filtered = useMemo(
    () =>
      active === "Todos"
        ? projects
        : projects.filter((p) => p.category === active),
    [active],
  );

  return (
    <section id="projetos" className="relative py-28 sm:py-36">
      <div className="container-x">
        <SectionHeading
          index="01"
          eyebrow="Mural"
          title="Trabalhos selecionados"
          description="Filtre por tipo, passe o mouse nos cards e abra o que chamar sua atenção."
        />

        {/* Filtros de categoria */}
        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setActive(cat.name)}
                aria-pressed={active === cat.name}
                className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                  active === cat.name
                    ? "text-ink-950"
                    : "text-white/60 hover:text-white"
                }`}
              >
                {active === cat.name && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-full bg-white"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {cat.name}
                  {/* A contagem deixa claro quantos projetos há em cada filtro */}
                  <span
                    className={
                      active === cat.name ? "text-ink-950/45" : "text-white/30"
                    }
                  >
                    {cat.count}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        {/* Grade do mural */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 32, scale: 0.96, filter: "blur(6px)" }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  filter: "blur(0px)",
                }}
                exit={{ opacity: 0, scale: 0.94, filter: "blur(4px)" }}
                viewport={{ once: true, margin: "-60px" }}
                // Cards da mesma linha entram em cascata (esquerda → direita).
                transition={{ duration: 0.65, delay: (i % 2) * 0.1, ease: EASE }}
                className={project.featured ? "md:col-span-2" : ""}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
