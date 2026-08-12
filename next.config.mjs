/** @type {import('next').NextConfig} */
const nextConfig = {
  // Gera um build "standalone" — ideal para empacotar em uma imagem Docker enxuta.
  output: "standalone",
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
