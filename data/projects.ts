// =============================================================
//  SEUS PROJETOS (placeholders editáveis)
//
//  Para adicionar/editar um projeto, basta alterar esta lista.
//  - category: usada nos filtros do mural (qualquer texto serve).
//  - gradient: cor de fundo da capa (qualquer valor CSS de background).
//  - tags: pequenas etiquetas exibidas no card.
//  - github: link do repositório (botão "Código"). Omita se não tiver.
//  - demo: link da versão ao vivo (botão "Ver demo"). Omita se não tiver.
//  - featured: true deixa o card maior, em destaque no mural.
//
//  Dica: cada card mostra os botões "Código" e/ou "Ver demo" só quando
//  o respectivo link existe. A venda em si acontece no formulário lá
//  embaixo (seção Contato), que captura o interessado.
// =============================================================

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  year: string;
  tags: string[];
  gradient: string;
  github?: string;
  demo?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "beb-erp",
    title: "B&B Car Sound",
    subtitle: "ERP para loja de som automotivo",
    description:
      "Sistema de gestão sob medida para lojas de som e acessórios automotivos. Cobre todo o ciclo: do PDV à Ordem de Serviço, do estoque fracionado ao financeiro e à agenda de box.",
    category: "Web",
    year: "2025",
    tags: ["Spring Boot", "Java 21", "React 19", "PostgreSQL", "Docker"],
    gradient: "linear-gradient(135deg, #0a84ff 0%, #5e5ce6 55%, #bf5af2 100%)",
    github: "https://github.com/Massayuki2213/BeB-ERP",
    // sem demo pública — roda localmente via Docker
    featured: true,
  },
  {
    id: "central-pedidos",
    title: "Central de Pedidos",
    subtitle: "Plataforma B2B de pedidos · PWA",
    description:
      "Lojistas montam pedidos por um app instalável (PWA) e a equipe interna gerencia catálogo, preços e pedidos. Integra com o ERP legado, login via Keycloak e fotos em object storage (MinIO).",
    category: "Web",
    year: "2025",
    tags: ["React 19", "Spring Boot", "Keycloak", "PostgreSQL", "PWA"],
    gradient: "linear-gradient(135deg, #34c759 0%, #06b6d4 100%)",
    // github: "https://github.com/Massayuki2213/..." (confirmar URL)
    // sem demo pública — roda localmente (HTTPS via Caddy)
  },
  {
    id: "gerador-docs",
    title: "Gerador de Docs ERP",
    subtitle: "Manuais de usuário gerados com IA de visão",
    description:
      "Lê os prints de cada módulo do ERP, usa a IA Claude (Anthropic) para enxergar e explicar cada tela em linguagem simples, e gera um manual em Word (.docx) pronto para o usuário final.",
    category: "IA",
    year: "2025",
    tags: ["Python", "Claude AI", "IA de Visão", "Word .docx"],
    gradient: "linear-gradient(135deg, #d97757 0%, #ff9f0a 100%)",
    // github: "https://github.com/Massayuki2213/..." (confirmar URL)
    // ferramenta de linha de comando — sem demo pública
  },
  {
    id: "aurora",
    title: "Aurora",
    subtitle: "Plataforma de analytics em tempo real",
    description:
      "Dashboard que transforma milhões de eventos em insights claros, com visualizações fluidas e foco total em performance.",
    category: "Web",
    year: "2025",
    tags: ["Next.js", "WebSockets", "D3"],
    gradient: "linear-gradient(135deg, #5e5ce6 0%, #bf5af2 55%, #ff375f 100%)",
    github: "https://github.com/seu-usuario/aurora",
    demo: "https://aurora.exemplo.com",
    featured: true,
  },
  {
    id: "halo",
    title: "Halo",
    subtitle: "App de meditação e foco",
    description:
      "Experiência mobile minimalista com áudio espacial e rituais diários para acalmar a mente.",
    category: "Mobile",
    year: "2025",
    tags: ["React Native", "Audio", "Design"],
    gradient: "linear-gradient(135deg, #0a84ff 0%, #5e5ce6 100%)",
    github: "https://github.com/seu-usuario/halo",
    demo: "https://halo.exemplo.com",
  },
  {
    id: "nimbus",
    title: "Nimbus",
    subtitle: "Assistente de escrita com IA",
    description:
      "Copiloto que entende contexto e ajuda a escrever melhor, mais rápido — com sugestões em streaming.",
    category: "IA",
    year: "2024",
    tags: ["LLM", "Python", "RAG"],
    gradient: "linear-gradient(135deg, #ff9f0a 0%, #ff375f 100%)",
    github: "https://github.com/seu-usuario/nimbus",
    // sem demo — o card mostra só o botão "Código"
  },
  {
    id: "atlas",
    title: "Atlas",
    subtitle: "Sistema de design open-source",
    description:
      "Biblioteca de componentes acessíveis e temáveis, adotada por mais de uma dúzia de produtos.",
    category: "Design",
    year: "2024",
    tags: ["React", "A11y", "Tokens"],
    gradient: "linear-gradient(135deg, #30d158 0%, #0a84ff 100%)",
    github: "https://github.com/seu-usuario/atlas",
    demo: "https://atlas.exemplo.com",
  },
  {
    id: "pulse",
    title: "Pulse",
    subtitle: "Monitoramento de infraestrutura",
    description:
      "Orquestração de containers com observabilidade integrada e alertas inteligentes em tempo real.",
    category: "Web",
    year: "2023",
    tags: ["Docker", "Go", "Grafana"],
    github: "https://github.com/seu-usuario/pulse",
    gradient: "linear-gradient(135deg, #64d2ff 0%, #5e5ce6 100%)",
    demo: "https://pulse.exemplo.com",
  },
  {
    id: "vesper",
    title: "Vesper",
    subtitle: "E-commerce headless premium",
    description:
      "Loja ultrarrápida com checkout em um toque, animações suaves e arquitetura headless escalável.",
    category: "Web",
    year: "2023",
    tags: ["Commerce", "Edge", "Stripe"],
    gradient: "linear-gradient(135deg, #bf5af2 0%, #0a84ff 100%)",
    github: "https://github.com/seu-usuario/vesper",
    demo: "https://vesper.exemplo.com",
    featured: true,
  },
];
