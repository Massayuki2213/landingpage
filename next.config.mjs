/**
 * O site é publicado como HTML estático no GitHub Pages, que não roda
 * código no servidor — por isso `output: "export"` (gera a pasta `out/`).
 *
 * No Pages o site vive em /landingpage/, então o build precisa saber
 * esse prefixo, senão CSS e JS apontam para a raiz e dão 404. Ele vem
 * pela variável NEXT_BASE_PATH (definida só no workflow do Actions),
 * para que `npm run dev` e o Docker continuem servindo na raiz.
 */
const basePath = process.env.NEXT_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  // Gera out/index.html em vez de out/index — evita 404 em rotas futuras.
  trailingSlash: true,
  // A otimização de imagens do Next exige servidor; no estático ela sai.
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
