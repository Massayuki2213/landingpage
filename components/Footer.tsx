import { site } from "@/data/site";
import { ArrowUpRight } from "./icons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contato" className="relative border-t border-white/5">
      {/* Brilho sutil, para o rodapé não morrer no preto */}
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-accent-indigo/10 blur-[140px]" />

      <div className="container-x py-20">
        {/* Chamada para contato — o site é estático, então é o e-mail direto */}
        <div className="flex flex-col items-start gap-6 border-b border-white/5 pb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-accent-purple">
              Contato
            </p>
            <h2 className="mt-4 max-w-lg text-balance text-3xl font-semibold leading-[1.15] tracking-tight sm:text-4xl">
              Tem um projeto em mente? Me manda um e-mail.
            </h2>
          </div>

          <a
            href={`mailto:${site.email}`}
            className="sheen group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-ink-950 transition-transform hover:scale-[1.03] active:scale-95"
          >
            {site.email}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="text-sm font-semibold text-white">
              {site.name}
              <span className="text-accent-purple">.</span>
            </p>
            <p className="mt-1 text-sm text-white/40">
              {site.location} · © {year}
            </p>
          </div>

          <div className="flex items-center gap-6">
            {site.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-white/50 transition-colors hover:text-white"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
