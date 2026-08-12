# =============================================================
#  Dockerfile multi-stage para a landing page.
#
#  O projeto virou site estático (`output: "export"` no
#  next.config.mjs), então não há mais servidor Node em produção:
#  o build gera a pasta `out/` e o nginx serve esses arquivos.
# =============================================================

# ---- Etapa 1: build estático ----
FROM node:20-alpine AS builder
WORKDIR /app
# libc6-compat ajuda algumas dependências nativas no Alpine.
RUN apk add --no-cache libc6-compat
COPY package.json package-lock.json* ./
# Usa npm ci quando há lockfile (reprodutível); senão, npm install.
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
# Sem NEXT_BASE_PATH: a imagem serve na raiz (/), não em /landingpage.
RUN npm run build

# ---- Etapa 2: runner (nginx servindo os estáticos) ----
FROM nginx:1.27-alpine AS runner
COPY --from=builder /app/out /usr/share/nginx/html
COPY nginx/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
