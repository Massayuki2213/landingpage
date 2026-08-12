import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    /*
     * Brutalismo não tem canto arredondado. Sobrescrevendo a escala inteira
     * (fora do `extend`), todo `rounded-*` que já existe no código passa a
     * render 0 — inclusive os 29 `rounded-full` das pílulas — sem precisar
     * editar cada chamada. As classes viram ruído e saem aos poucos.
     */
    borderRadius: {
      none: "0",
      DEFAULT: "0",
      sm: "0",
      md: "0",
      lg: "0",
      xl: "0",
      "2xl": "0",
      "3xl": "0",
      full: "0",
    },
    extend: {
      fontFamily: {
        // Injetadas por next/font no layout (self-hosted no build).
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        heading: ["var(--font-heading)", "system-ui", "sans-serif"],
      },
      colors: {
        bone: "#f5ead8", // fundo principal (creme)
        sand: "#ebddc5", // fundo de seção alternada
        clay: "#c67139", // acento terracota
        rust: "#8c491a", // terracota escuro (hover)
        moss: "#7a8a5e", // verde oliva
        peach: "#ffe1d0", // hover claro
        sage: "#ccdbb2", // verde claro sobre fundo escuro
        ember: "#f6a06b", // laranja claro sobre fundo escuro
        slate: "#645c50", // divisória sobre fundo escuro

        ink: {
          DEFAULT: "#201e1d", // tinta e bordas
          // Aliases temporários: os componentes ainda não migrados usam
          // bg-ink-900/800 etc. Apontam todos para a tinta nova para o site
          // não quebrar no meio da migração. Somem na última fase.
          950: "#201e1d",
          900: "#201e1d",
          800: "#201e1d",
          700: "#201e1d",
        },
      },
      borderWidth: {
        3: "3px",
      },
      boxShadow: {
        // Sombras duras, sem blur — a assinatura do estilo.
        "brut-sm": "4px 4px 0 #201e1d",
        brut: "6px 6px 0 #201e1d",
        "brut-lg": "10px 10px 0 #201e1d",
        "brut-xl": "14px 14px 0 #201e1d",
        "brut-clay": "6px 6px 0 #c67139",
        "brut-clay-lg": "8px 8px 0 #c67139",
      },
      maxWidth: {
        content: "1180px",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
