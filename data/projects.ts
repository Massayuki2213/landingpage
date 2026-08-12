// =============================================================
//  SEUS PROJETOS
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
];
