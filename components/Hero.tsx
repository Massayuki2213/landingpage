"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { site } from "@/data/site";
import { ArrowDown, Spark } from "./icons";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax: o conteúdo sobe e some, os blobs se movem em ritmos diferentes.
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const blobY1 = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const blobY2 = useTransform(scrollYProgress, [0, 1], [0, -160]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden"
    >
      {/* Aurora de fundo */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          style={{ y: blobY1 }}
          className="animate-aurora-1 absolute -left-20 top-10 h-[42rem] w-[42rem] rounded-full bg-accent-indigo/30 blur-[120px]"
        />
        <motion.div
          style={{ y: blobY2 }}
          className="animate-aurora-2 absolute -right-24 top-1/4 h-[38rem] w-[38rem] rounded-full bg-accent-purple/25 blur-[130px]"
        />
        <div className="animate-aurora-3 absolute bottom-0 left-1/3 h-[34rem] w-[34rem] rounded-full bg-accent-blue/20 blur-[140px]" />
        {/* Grade sutil + vinheta */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,#050507_100%)]" />
      </div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="container-x flex flex-col items-center text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="glass mb-8 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-white/70"
        >
          <Spark className="h-3.5 w-3.5 text-accent-purple" />
          {site.role}
        </motion.div>

        <h1 className="max-w-4xl text-balance text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl md:text-8xl">
          {site.heroTitle.split("\n").map((line, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                duration: 0.9,
                delay: 0.15 + i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={i === 1 ? "block text-gradient" : "block"}
            >
              {line}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-7 max-w-xl text-balance text-base text-white/55 sm:text-lg"
        >
          {site.heroSubtitle}
        </motion.p>

        {/* O que eu faço — deixa claro logo de cara, sem precisar rolar */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {site.services.map((service, i) => (
            <motion.span
              key={service}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 + i * 0.07 }}
              className="glass rounded-full px-4 py-1.5 text-xs text-white/60"
            >
              {service}
            </motion.span>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
        >
          <a
            href="#projetos"
            className="sheen group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-ink-950 transition-transform hover:scale-[1.03] active:scale-95"
          >
            Ver o mural
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </a>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/5"
          >
            Entrar em contato
          </a>
        </motion.div>
      </motion.div>

      {/* Indicador de scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3"
      >
        <span className="text-[11px] uppercase tracking-[0.2em] text-white/30">
          Role para ver
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-9 w-5 items-start justify-center rounded-full border border-white/20 p-1.5"
        >
          <span className="h-1.5 w-1 rounded-full bg-white/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
