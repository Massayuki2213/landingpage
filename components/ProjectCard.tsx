"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import type { Project } from "@/data/projects";
import { ArrowUpRight, Github } from "./icons";

const SPRING = { stiffness: 220, damping: 18, mass: 0.6 };

/**
 * Card com inclinação 3D que segue o mouse (efeito tilt), brilho que
 * acompanha o cursor, capa com parallax no scroll e dois botões de
 * ação: "Código" (GitHub) e "Ver demo".
 */
export default function ProjectCard({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);

  const rotateX = useSpring(useMotionValue(0), SPRING);
  const rotateY = useSpring(useMotionValue(0), SPRING);
  // Posição do brilho (em %) que segue o cursor.
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  // Parallax: a capa desliza mais devagar que o card durante o scroll.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const coverY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotateY.set((px - 0.5) * 12);
    rotateX.set((0.5 - py) * 12);
    glowX.set(px * 100);
    glowY.set(py * 100);
  }

  function handleLeave() {
    rotateX.set(0);
    rotateY.set(0);
    glowX.set(50);
    glowY.set(50);
  }

  const glow = useMotionTemplate`radial-gradient(420px circle at ${glowX}% ${glowY}%, rgba(255,255,255,0.12), transparent 45%)`;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      whileHover={{ scale: 1.012 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-800 ring-soft [transform-style:preserve-3d]"
    >
      {/* Capa com gradiente + parallax */}
      <div className="relative h-56 w-full overflow-hidden md:h-64">
        <motion.div
          style={{ y: coverY, background: project.gradient }}
          className="absolute -inset-y-[12%] inset-x-0"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_50%)] mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-800 via-transparent to-transparent opacity-80" />
        <span
          className="absolute left-5 top-5 select-none text-7xl font-bold uppercase tracking-tighter text-white/15 transition-transform duration-500 group-hover:scale-105"
          style={{ transform: "translateZ(40px)" }}
        >
          {project.title.slice(0, 2)}
        </span>
        <span className="glass absolute right-5 top-5 rounded-full px-3 py-1 text-xs text-white/80">
          {project.year}
        </span>
      </div>

      {/* Conteúdo */}
      <div
        className="flex flex-1 flex-col p-6"
        style={{ transform: "translateZ(30px)" }}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-white">
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-white/50">{project.subtitle}</p>
          </div>
          <span className="shrink-0 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/50">
            {project.category}
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-white/55">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/60"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Ações: Código (GitHub) e Ver demo — some inteiro se o projeto
            não tem nenhum link, para não sobrar um vão no rodapé do card. */}
        <div
          className={`mt-auto flex flex-wrap gap-3 ${
            project.github || project.demo ? "pt-6" : ""
          }`}
        >
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="sheen inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-ink-950 transition-transform hover:scale-[1.04] active:scale-95"
            >
              <Github className="h-4 w-4" />
              Código
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/5"
            >
              Ver demo
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </a>
          )}
        </div>
      </div>

      {/* Brilho que segue o cursor */}
      <motion.div
        style={{ background: glow }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Borda que acende na cor do projeto no hover */}
      <div
        style={{ background: project.gradient }}
        className="gradient-border pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-70"
      />
    </motion.div>
  );
}
