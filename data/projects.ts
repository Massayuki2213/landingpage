// =============================================================
//  SEUS PROJETOS
//
//  Para adicionar/editar um projeto, basta alterar esta lista.
//  - category: usada nos filtros do mural e no topo do card.
//  - color: cor chapada da faixa do card. Use a paleta do tema
//    (#c67139 terracota, #7a8a5e oliva, #ebddc5 areia, #201e1d tinta).
//  - textColor: cor do texto sobre essa faixa — creme ou tinta.
//  - impacto: o resultado concreto do projeto, em uma linha
//    (ex.: "de 2 deploys por mês para 40 por semana"). Opcional:
//    o card só mostra o bloco quando o campo existe.
//  - tags: pequenas etiquetas exibidas no card.
//  - github: link do repositório (botão "Código"). Omita se não tiver.
//  - demo: link da versão ao vivo (botão "Ver demo"). Omita se não tiver.
//  - featured: true deixa o card maior, em destaque no mural.
// =============================================================

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  year: string;
  tags: string[];
  /** Cor chapada da faixa do card. */
  color: string;
  /** Cor do texto sobre a faixa. */
  textColor: string;
  /** Resultado concreto, em uma linha. */
  impacto?: string;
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
    color: "#c67139",
    textColor: "#f5ead8",
    // impacto: "preencher com um resultado concreto (ex.: tempo de fechamento
    // de caixa, pedidos por dia, horas economizadas por semana)",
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
    color: "#7a8a5e",
    textColor: "#f5ead8",
    // impacto: "preencher (ex.: pedidos digitados por semana, redução de erro
    // de digitação, tempo do pedido chegar ao ERP)",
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
    color: "#ebddc5",
    textColor: "#201e1d",
    // impacto: "preencher (ex.: horas de escrita de manual economizadas por
    // módulo, número de telas documentadas)",
    // github: "https://github.com/Massayuki2213/..." (confirmar URL)
    // ferramenta de linha de comando — sem demo pública
  },
  {
    id: "hermes-oficina",
    title: "Hermes",
    subtitle: "Sistema de gestão para oficina mecânica",
    description:
      "Monorepo com app desktop e API própria, cobrindo a operação inteira da oficina: clientes e carros, orçamentos, ordens de serviço, agenda de box, estoque de peças, compras e fornecedores, caixa, contas e relatórios. Acesso por perfil (dono, atendente, mecânico).",
    category: "Desktop",
    year: "2026",
    tags: ["Electron", "React", "Fastify", "Prisma", "PostgreSQL", "Redis"],
    color: "#201e1d",
    textColor: "#f5ead8",
    // impacto: "preencher (ex.: tempo de emissão de uma OS, peças
    // localizadas sem planilha, fechamento de caixa)",
    github: "https://github.com/Massayuki2213/oficina-sistema",
    // sem demo pública — é aplicação desktop
    featured: true,
  },
];
