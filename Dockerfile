# =============================================================
#  Dockerfile multi-stage para a landing page (Next.js standalone)
#  Imagem final enxuta, rodando como usuário sem privilégios.
# =============================================================

# ---- Etapa 1: dependências ----
FROM node:20-alpine AS deps
WORKDIR /app
# libc6-compat ajuda algumas dependências nativas no Alpine.
RUN apk add --no-cache libc6-compat
COPY package.json package-lock.json* ./
# Usa npm ci quando há lockfile (reprodutível); senão, npm install.
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi

# ---- Etapa 2: build ----
FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# ---- Etapa 3: runner (produção) ----
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Usuário não-root
RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs

# Artefatos do build standalone
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

CMD ["node", "server.js"]
