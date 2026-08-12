import { site } from "@/data/site";
import { ArrowUpRight } from "./icons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contato" className="border-t-4 border-ink">
      {/* Chamada de contato — bloco terracota com sombra dura, o ponto mais
          alto de contraste da página inteira. */}
      <div className="container-x py-20">
        <div className="border-4 border-ink bg-clay p-8 text-bone shadow-brut-xl sm:p-12">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-16">
            <div>
              <span className="label">Contato</span>
              <h2 className="mt-4 max-w-xl text-balance font-heading text-3xl leading-[1.05] sm:text-5xl">
                Tem um projeto em mente?
              </h2>
              <p className="mt-5 max-w-md text-[17px] leading-relaxed">
                Respondo em até um dia útil. Me manda um e-mail contando o que
                você precisa.
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:min-w-[280px]">
              <a
                href={`mailto:${site.email}`}
                className="press label flex items-center justify-between gap-3 border-3 border-ink bg-bone px-5 py-4 text-ink shadow-brut"
              >
                {site.email}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              {site.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press label flex items-center justify-between gap-3 border-3 border-ink bg-ink px-5 py-4 text-bone shadow-brut"
                >
                  {social.label}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Rodapé de fato */}
      <div className="border-t-4 border-ink">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 sm:flex-row">
          <span className="label">
            © {year} {site.name}
          </span>
          <span className="label">
            {site.location} · Feito à mão
          </span>
        </div>
      </div>
    </footer>
  );
}
