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
    <section id="projetos" className="border-b-4 border-ink py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          index="01"
          eyebrow="Mural"
          title="Trabalhos selecionados"
          description="Filtre por tipo e abra o que chamar sua atenção."
        />

        {/* Filtros — blocos com borda, não pílulas */}
        <Reveal delay={0.05}>
          <div className="mt-12 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setActive(cat.name)}
                aria-pressed={active === cat.name}
                className={`label relative border-3 border-ink px-4 py-2.5 transition-colors duration-100 ${
                  active === cat.name ? "text-bone" : "text-ink hover:bg-peach"
                }`}
              >
                {active === cat.name && (
                  // Bloco sólido que desliza entre os filtros
                  <motion.span
                    layoutId="filter-block"
                    className="absolute inset-0 bg-ink"
                    transition={{ type: "spring", stiffness: 500, damping: 40 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {cat.name}
                  <span
                    className={
                      active === cat.name ? "text-ember" : "text-rust"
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
          className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                viewport={{ once: true, margin: "-60px" }}
                // Cards da mesma linha entram em cascata (esquerda → direita).
                transition={{ duration: 0.45, delay: (i % 2) * 0.08, ease: EASE }}
                className={project.featured ? "md:col-span-2" : ""}
              >
                {/* O número do card vem da posição na lista completa, para não
                    mudar quando um filtro é aplicado. */}
                <ProjectCard
                  project={project}
                  index={projects.findIndex((p) => p.id === project.id)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
