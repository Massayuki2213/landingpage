"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { site } from "@/data/site";

const links = [
  { label: "Projetos", id: "projetos" },
  { label: "TCC", id: "tcc" },
  { label: "Processo", id: "processo" },
  { label: "Sobre", id: "sobre" },
];

export default function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  // Marca no menu qual seção está no meio da tela — dá noção de onde a pessoa está.
  useEffect(() => {
    const elements = links
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      // A faixa central da tela é a única "ativa".
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b-4 border-ink bg-bone transition-shadow duration-150 ${
        scrolled ? "shadow-brut-sm" : ""
      }`}
    >
      <nav className="mx-auto flex w-full max-w-content items-center justify-between gap-6 px-6 py-4 sm:px-8">
        <a
          href="#top"
          className="flex items-center gap-3 font-heading text-xl tracking-tight"
        >
          {/* Quadrado de acento — a marca do design system */}
          <span className="h-6 w-6 border-3 border-ink bg-clay" />
          {site.name}
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={active === link.id ? "true" : undefined}
                className={`label block border-3 px-3 py-2 transition-colors duration-100 ${
                  active === link.id
                    ? "border-ink bg-ink text-bone"
                    : "border-transparent text-ink hover:border-ink"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {/* Site estático: sem formulário, o contato é o e-mail direto. */}
          <a
            href={`mailto:${site.email}`}
            className="press label hidden border-3 border-ink bg-ink px-4 py-2 text-bone shadow-brut-clay sm:inline-flex"
          >
            Contato
          </a>

          <button
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center border-3 border-ink bg-bone text-xl leading-none md:hidden"
          >
            {open ? "×" : "≡"}
          </button>
        </div>
      </nav>

      {/* Menu mobile */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15, ease: "linear" }}
            className="border-t-4 border-ink bg-bone md:hidden"
          >
            <ul className="flex flex-col">
              {links.map((link) => (
                <li key={link.id} className="border-b-3 border-ink last:border-0">
                  <a
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    className={`label flex items-center justify-between px-6 py-4 ${
                      active === link.id ? "bg-ink text-bone" : "text-ink"
                    }`}
                  >
                    {link.label}
                    {active === link.id && (
                      <span className="h-2.5 w-2.5 bg-clay" />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
