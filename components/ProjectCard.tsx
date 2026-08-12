import type { Project } from "@/data/projects";
import { ArrowUpRight, Github } from "./icons";

/**
 * Card brutalista: borda grossa, sombra dura e faixa de cor chapada no topo.
 *
 * O tilt 3D, o brilho que seguia o cursor e o parallax da capa saíram na
 * migração — eram profundidade macia, o oposto do que este estilo pede.
 * No lugar deles, o card "afunda" na própria sombra ao passar o mouse.
 */
export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const numero = String(index + 1).padStart(2, "0");

  return (
    <article className="press group flex h-full flex-col border-4 border-ink bg-bone shadow-brut-lg">
      {/* Faixa de cor: categoria à esquerda, número à direita */}
      <div
        className="flex items-center justify-between gap-3 border-b-4 border-ink px-5 py-3"
        style={{ background: project.color, color: project.textColor }}
      >
        <span className="label">{project.category}</span>
        <span className="font-heading text-xl leading-none">{numero}</span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-heading text-2xl leading-[1.05] sm:text-3xl">
            {project.title}
          </h3>
          <span className="label shrink-0 text-rust">{project.year}</span>
        </div>

        <p className="mt-2 text-[15px] font-bold">{project.subtitle}</p>

        <p className="mt-4 text-[15px] leading-[1.55]">{project.description}</p>

        {/* Resultado concreto — só aparece quando o projeto tem o dado */}
        {project.impacto && (
          <p className="mt-5 border-l-4 border-clay pl-3 text-sm font-bold">
            {project.impacto}
          </p>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="border-2 border-ink px-2.5 py-1 text-xs font-bold uppercase tracking-[0.06em]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Ações: some inteiro quando o projeto não tem nenhum link. As colunas
          seguem a quantidade de links — com dois fica meio a meio, com um só
          a linha é inteira (senão a metade direita fica vazia). */}
      {(project.github || project.demo) && (
        <div
          className={`mt-auto grid grid-cols-1 border-t-4 border-ink ${
            project.github && project.demo ? "sm:grid-cols-2" : ""
          }`}
        >
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="label flex items-center justify-between gap-2 px-5 py-4 transition-colors duration-100 hover:bg-ink hover:text-bone"
            >
              <span className="inline-flex items-center gap-2">
                <Github className="h-4 w-4" />
                Código
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="label flex items-center justify-between gap-2 border-t-4 border-ink px-5 py-4 transition-colors duration-100 hover:bg-ink hover:text-bone sm:border-l-4 sm:border-t-0"
            >
              Ver demo
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
      )}
    </article>
  );
}
