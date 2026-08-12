# Mural de Projetos — Landing Page

Landing page de portfólio com design inspirado na Apple e interações refinadas
(scroll suave, parallax, reveal, cards com tilt 3D e filtros animados).
Construída com **Next.js + React + TailwindCSS + Framer Motion** e empacotada
com **Docker** (app + nginx como reverse proxy).

---

## ✨ Destaques

- **Scroll suave** (Lenis) estilo keynote da Apple
- **Barra de progresso** no topo mostrando o quanto já foi rolado
- **Hero com aurora** animada e parallax no scroll
- **Mural de projetos** com cards 3D que seguem o mouse (tilt + brilho),
  capa com parallax e entrada em cascata conforme você rola
- **Filtros por categoria** com contagem e transição de pílula animada
- **Seções numeradas** (01 → 04) e menu que destaca a seção atual
- **Seção "Como funciona"** com trilho que se preenche no scroll
- **Scroll reveal** em cascata, título palavra a palavra e contadores animados
- **Faixa de tecnologias** que acelera e inverte conforme o scroll
- **Responsivo**, modo escuro nativo e respeito a `prefers-reduced-motion`
- **Standalone build** → imagem Docker enxuta, rodando como usuário não-root

---

## 🚀 Rodando localmente (sem Docker)

```bash
npm install
npm run dev
```

Acesse <http://localhost:3000>.

Build de produção:

```bash
npm run build
npm start
```

---

## 🐳 Rodando com Docker (orquestração completa)

Sobe a aplicação Next.js **e** o nginx (reverse proxy com gzip, cache de
estáticos e cabeçalhos de segurança):

```bash
docker compose up --build
```

Acesse <http://localhost:8080>.

Para rodar em segundo plano e depois parar:

```bash
docker compose up --build -d   # inicia
docker compose logs -f         # acompanha os logs
docker compose down            # para e remove os containers
```

### Arquitetura dos containers

```
  navegador ──▶ :8080  ┌─────────────┐      ┌──────────────────┐
                       │   nginx     │ ───▶ │  web (Next.js)   │
                       │ reverse     │      │  server.js :3000 │
                       │ proxy + gzip│      └──────────────────┘
                       └─────────────┘
                         rede: mural-net
```

Quer servir só a aplicação, sem o nginx? Basta:

```bash
docker build -t mural .
docker run -p 3000:3000 mural
```

---

## 🎨 Personalização

Tudo que você normalmente vai querer mudar está em **dois arquivos**, sem
precisar tocar nos componentes:

| Arquivo              | O que controla                                           |
| -------------------- | -------------------------------------------------------- |
| `data/site.ts`       | Nome, cargo, textos do hero, chips de serviços, passos do processo, contato, redes, estatísticas, stack |
| `data/projects.ts`   | Os projetos do mural (título, descrição, tags, capa, link)       |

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
  gradient: "linear-gradient(135deg, #5e5ce6, #ff375f)", // capa
  github: "https://github.com/voce/meu-projeto", // botão "Código" (opcional)
  demo: "https://meu-projeto.com",  // botão "Ver demo" (opcional)
  featured: true,                  // opcional: ocupa 2 colunas
}
```

> Cada card mostra os botões **"Código"** e **"Ver demo"** apenas quando o
> respectivo link (`github` / `demo`) existe. Omita o campo se não tiver.
>
> A capa (`gradient`) aceita **qualquer valor CSS de background** — um
> `linear-gradient`, uma cor sólida ou `url(...)` de uma imagem em `public/`.

### Receber os leads do formulário

O formulário da seção **Contato** envia para a rota `POST /api/contact`.
Por padrão, o lead é gravado no log do container (`docker compose logs web`).
Para encaminhar automaticamente, defina a variável de ambiente
`CONTACT_WEBHOOK_URL` (já há um exemplo comentado no `docker-compose.yml`):

```bash
CONTACT_WEBHOOK_URL=https://discord.com/api/webhooks/...
```

Funciona com webhooks de Discord, Slack, Zapier, n8n, etc. Para enviar por
e-mail, edite `app/api/contact/route.ts` e plugue seu provedor (Resend,
SendGrid, SMTP...).

### Ajustar cores e animações

- Paleta e keyframes ficam em `tailwind.config.ts`
- Estilos globais e utilitários (`.glass`, `.text-gradient`) em `app/globals.css`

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
  Hero.tsx          # aurora, parallax e chips de serviços
  Marquee.tsx       # faixa de tecnologias reativa ao scroll
  Projects.tsx      # mural + filtros
  ProjectCard.tsx   # card com tilt 3D e capa em parallax
  Process.tsx       # "Como funciona" com trilho animado
  About.tsx         # bio + contadores
  Contact.tsx       # formulário de leads
  SectionHeading.tsx# cabeçalho numerado reaproveitado nas seções
  Reveal.tsx        # scroll reveal (Reveal, Stagger, StaggerItem)
  RevealWords.tsx   # revelação palavra a palavra
  SmoothScroll.tsx  # Lenis
  Footer.tsx / icons.tsx
data/
  site.ts           # textos e config do site
  projects.ts       # projetos do mural
nginx/
  nginx.conf        # configuração do reverse proxy
Dockerfile          # build multi-stage (standalone)
docker-compose.yml  # orquestração web + nginx
```

---

## 🛠️ Stack

Next.js 14 (App Router) · React 18 · TypeScript · TailwindCSS 3 ·
Framer Motion · Lenis · Docker · nginx
