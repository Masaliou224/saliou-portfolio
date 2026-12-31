/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // rgb(var(--color-x) / <alpha-value>) permet les modifiers d'opacité
        // (bg-accent/10, border-line/50, etc.) tout en restant pilotable par thème.
        ink: "rgb(var(--color-ink) / <alpha-value>)",
        surface: "rgb(var(--color-surface) / <alpha-value>)",
        surface2: "rgb(var(--color-surface2) / <alpha-value>)",
        line: "rgb(var(--color-line) / <alpha-value>)",
        "line-soft": "rgb(var(--color-line-soft) / <alpha-value>)",
        mist: "rgb(var(--color-mist) / <alpha-value>)",
        "mist-dim": "rgb(var(--color-mist-dim) / <alpha-value>)",
        "mist-faint": "rgb(var(--color-mist-faint) / <alpha-value>)",
        accent: "rgb(var(--color-accent) / <alpha-value>)",
        accent2: "rgb(var(--color-accent2) / <alpha-value>)",
        accent3: "rgb(var(--color-accent3) / <alpha-value>)",
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      // Valeurs définies dans src/index.css (--space-*)
      spacing: {
        "page-x": "var(--space-page-x)",
        "page-top": "var(--space-page-top)",
        "page-bottom": "var(--space-page-bottom)",
        section: "var(--space-section)",
        block: "var(--space-block)",
        card: "var(--space-card)",
        grid: "var(--space-grid)",
        item: "var(--space-item)",
        list: "var(--space-list)",
        sidebar: "var(--space-sidebar)",
        "sidebar-block": "var(--space-sidebar-block)",
      },
      borderRadius: {
        card: "10px",
      },
    },
  },
  plugins: [],
};
