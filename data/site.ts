// =============================================================
//  CONFIGURAÇÃO GLOBAL DO SITE
//  Edite estes valores para personalizar nome, textos e contato.
// =============================================================

import { projects } from "./projects";

export const site = {
  name: "Massayuki",
  role: "Desenvolvedor & Designer de Produto",
  // Texto grande do hero. Use \n para quebrar linha onde quiser.
  heroTitle: "Um mural\ndos meus projetos.",
  heroSubtitle:
    "Uma coleção viva do que eu construo — produtos digitais, experimentos e ideias que ganham forma. Desenhados com cuidado, do conceito ao pixel.",
  // Aparece no rodapé e na seção de contato.
  email: "gmoraes806@gmail.com",
  location: "São Paulo, Brasil",
  socials: [
    { label: "GitHub", href: "https://github.com/Massayuki2213" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Twitter / X", href: "https://x.com" },
  ],
  // Números exibidos no grid do hero.
  //
  // Mantenha honesto: quem lê confere. O terceiro item é contado
  // automaticamente a partir de data/projects.ts, então ele nunca
  // fica defasado quando você adiciona ou tira um projeto.
  stats: [
    { value: 2, suffix: " anos", label: "De experiência" },
    { value: 5, suffix: "", label: "Clientes atendidos" },
    { value: projects.length, suffix: "", label: "Projetos no mural" },
    { value: 100, suffix: "%", label: "Feito com cuidado" },
  ],
  // Chips logo abaixo do subtítulo do hero — o que você faz, em poucas palavras.
  services: [
    "Sistemas web sob medida",
    "Apps & PWAs",
    "Automação com IA",
    "Integração com ERP",
  ],
  // Passos da seção "Como funciona" — explica o processo de trabalho.
  process: [
    {
      title: "Conversa",
      description:
        "A gente entende o problema, o prazo e o orçamento. Sem formulário interminável: uma call ou uma troca de mensagens já resolve.",
      duration: "1 a 2 dias",
    },
    {
      title: "Protótipo",
      description:
        "Monto uma versão navegável do que foi combinado. Você usa antes de existir código de produção — mudar de ideia aqui é barato.",
      duration: "1 a 2 semanas",
    },
    {
      title: "Entrega",
      description:
        "Desenvolvo, testo e coloco no ar com Docker. Você recebe o sistema rodando, o código e a documentação.",
      duration: "4 a 8 semanas",
    },
  ],
  // Tecnologias que rolam na faixa (marquee) abaixo do hero.
  stack: [
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Python",
    "Docker",
    "PostgreSQL",
    "Figma",
    "TailwindCSS",
    "AWS",
    "Framer Motion",
    "GraphQL",
  ],
};
