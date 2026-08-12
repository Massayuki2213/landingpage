# Mural de Projetos — Landing Page

Landing page de portfólio em **estilo brutalista**: bordas grossas, sombras
duras sem desfoque, cores chapadas e tipografia display. Construída com
**Next.js + React + TailwindCSS + Framer Motion**, publicada como site
estático no **GitHub Pages**.

🔗 **No ar:** <https://massayuki2213.github.io/landingpage/>

---

## ✨ Destaques

- **Scroll suave** (Lenis), com movimento seco — sem desfoque em nenhuma entrada
- **Barra de progresso** no topo mostrando o quanto já foi rolado
- **Hero** em duas colunas, com grid de números e contadores animados
- **Mural de projetos** com faixa de cor chapada, cascata de entrada e
  cards que "afundam" na própria sombra no hover
- **Filtros por categoria** com contagem e bloco sólido que desliza
- **Seções numeradas** (01 → 03) e menu que destaca a seção atual
- **Seção "Como funciona"** com trilho que se preenche no scroll
- **Faixa de tecnologias** que acelera e inverte conforme o scroll
- **Responsivo** e respeito a `prefers-reduced-motion`
- **Site estático** → sem servidor, sem custo, deploy automático a cada push

### Paleta

| Token | Cor | Uso |
| ----- | --- | --- |
| `bone` | `#f5ead8` | fundo principal |
| `sand` | `#ebddc5` | fundo de seção alternada |
| `ink` | `#201e1d` | texto e todas as bordas |
| `clay` | `#c67139` | acento terracota |
| `rust` | `#8c491a` | acento escuro / hover |
| `moss` | `#7a8a5e` | verde de apoio |

Tipografia: **Caprasimo** (títulos) e **Figtree** (corpo), carregadas por
`next/font` — baixadas no build e servidas junto com o site, sem chamada ao
Google em runtime.

> O `borderRadius` está zerado no nível do tema em `tailwind.config.ts`: mesmo
> que um `rounded-*` escape para o código, ele renderiza quadrado.

---

## 🚀 Rodando localmente (sem Docker)

```bash
npm install
npm run dev
```

Acesse <http://localhost:3000>.

Build de produção (gera a pasta `out/` com o site estático):

```bash
npm run build
```

---

## 🚀 Publicação (GitHub Pages)

O site é **estático** (`output: "export"` no `next.config.mjs`) e vai para o
GitHub Pages automaticamente: todo push na `main` dispara
`.github/workflows/deploy.yml`, que faz o build e publica.

No ar em <https://massayuki2213.github.io/landingpage/>.

> **Pré-requisito no repositório:** em *Settings → Pages*, o **Source** precisa
> estar em **GitHub Actions** (e não em "Deploy from a branch" — nesse modo o
> Pages serve o `README.md` em vez do site).

Como o site vive no subcaminho `/landingpage/`, o workflow define
`NEXT_BASE_PATH=/landingpage` no build. Sem isso, o CSS e o JS apontariam para
a raiz do domínio e dariam 404. Localmente a variável não é definida, então
`npm run dev` continua servindo na raiz.

Trocou o nome do repositório? Ajuste `NEXT_BASE_PATH` no workflow.

---

## 🐳 Rodando com Docker

Faz o build estático e serve com nginx (gzip, cache de estáticos e cabeçalhos
de segurança) — útil para conferir o build de produção na sua máquina:

```bash
docker compose up --build
```

Acesse <http://localhost:8090>.

```bash
docker compose up --build -d   # em segundo plano
docker compose logs -f         # acompanha os logs
docker compose down            # para e remove
```

```
  navegador ──▶ :8090  ┌──────────────────────────┐
                       │  nginx                   │
                       │  serve out/ (estático)   │
                       └──────────────────────────┘
```

---

## 🎨 Personalização

Tudo que você normalmente vai querer mudar está em **dois arquivos**, sem
precisar tocar nos componentes:

| Arquivo              | O que controla                                           |
| -------------------- | -------------------------------------------------------- |
| `data/site.ts`       | Nome, cargo, textos do hero, chips de serviços, passos do processo, contato, redes, estatísticas, stack |
| `data/projects.ts`   | Os projetos do mural (título, descrição, tags, cor da faixa, impacto, links) |

### Ajustar a seção "Como funciona"

Os passos vêm de `site.process` em `data/site.ts` — a numeração (01, 02, 03)
e o trilho que se preenche no scroll se adaptam sozinhos à quantidade de itens:

```ts
process: [
  {
    title: "Conversa",
    description: "O que acontece nessa etapa.",
    duration: "1 a 2 dias",   // aparece na etiqueta ao lado do título
  },
  // ...
],
```

Os chips abaixo do subtítulo do hero saem de `site.services` — uma lista de
strings curtas dizendo o que você faz.

### Adicionar um projeto

Abra `data/projects.ts` e acrescente um item à lista:

```ts
{
  id: "meu-projeto",
  title: "Meu Projeto",
  subtitle: "Uma frase curta",
  description: "Descrição um pouco maior do que é o projeto.",
  category: "Web",                 // vira um filtro automaticamente
  year: "2026",
  tags: ["Next.js", "Postgres"],
  color: "#c67139",                // faixa do topo do card (use a paleta)
  textColor: "#f5ead8",            // texto sobre essa faixa
  impacto: "de 2h para 10min por pedido", // opcional: resultado concreto
  github: "https://github.com/voce/meu-projeto", // botão "Código" (opcional)
  demo: "https://meu-projeto.com",  // botão "Ver demo" (opcional)
  featured: true,                  // opcional: ocupa 2 colunas
}
```

> Cada card mostra os botões **"Código"** e **"Ver demo"** apenas quando o
> respectivo link (`github` / `demo`) existe — e a barra de ações some inteira
> se não houver nenhum.
>
> O bloco de **`impacto`** (com a barra terracota à esquerda) só aparece quando
> o campo existe. É o que dá peso ao card: prefira número a adjetivo.
>
> O número do card (01, 02, …) vem da posição na lista e não muda quando um
> filtro é aplicado.

### Contato

O site é estático, então **não há formulário nem back-end**: o GitHub Pages só
serve arquivos, não roda código. O contato acontece pelo e-mail em
`site.email` — usado no botão do topo, no botão "Entrar em contato" do hero e
na chamada do rodapé.

Se um dia quiser o formulário de volta, as opções são hospedar num serviço que
rode Node (Vercel, Netlify, Render) ou plugar um serviço de formulário externo
(Formspree, Web3Forms) mantendo o site no Pages.

### Ajustar cores e animações

- Paleta, sombras duras e `borderRadius` zerado ficam em `tailwind.config.ts`
- Utilitários do estilo em `app/globals.css`:
  - `.brut` / `.brut-sm` — borda grossa + sombra dura
  - `.mark` — bloco de cor sólida atrás de uma palavra
  - `.label` — rótulo em caixa alta com espaçamento largo
  - `.press` — o "afundar" na própria sombra no hover
- A curva de saída das animações é a constante `EASE` em `components/Reveal.tsx`

---

## 🧱 Estrutura

```
app/
  layout.tsx        # layout raiz + smooth scroll global
  page.tsx          # composição das seções
  globals.css       # estilos base + utilitários
  icon.svg          # favicon
components/
  Navbar.tsx        # menu fixo + destaque da seção atual
  ScrollProgress.tsx# barra de progresso no topo
  Hero.tsx          # título, grid de números e chips de serviços
  Marquee.tsx       # faixa de tecnologias reativa ao scroll
  Projects.tsx      # mural + filtros
  ProjectCard.tsx   # card com faixa de cor e sombra dura
  Process.tsx       # "Como funciona" com trilho animado
  About.tsx         # bio + ferramentas
  Counter.tsx       # contagem animada dos números
  SectionHeading.tsx# cabeçalho numerado reaproveitado nas seções
  Reveal.tsx        # scroll reveal (Reveal, Stagger, StaggerItem)
  RevealWords.tsx   # revelação palavra a palavra
  SmoothScroll.tsx  # Lenis
  Footer.tsx        # chamada de contato + redes
  icons.tsx
data/
  site.ts           # textos e config do site
  projects.ts       # projetos do mural
nginx/
  nginx.conf        # serve os estáticos de out/
Dockerfile          # build estático + nginx
docker-compose.yml  # sobe o nginx com o site
```

---

## 🛠️ Stack

Next.js 14 (App Router) · React 18 · TypeScript · TailwindCSS 3 ·
Framer Motion · Lenis · Docker · nginx
