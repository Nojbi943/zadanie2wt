/** @type {import('tailwindcss').Config} */
module.exports = {
  // cesta je relatívna ku konfigurácii; sleduje sa len stránka vo verzii Tailwind
  content: { relative: true, files: ["../clanok.html"] },
  theme: {
    // Breakpointy zodpovedajú súborom css/dyn/screen-480|768|1024|1440.css
    // (rovnaké rozdelenie ako v js/responsive-css.js):
    //   základ  = do 480 px   (mobil, napr. 360 × 740)
    //   sm      = od 481 px   (tablet, napr. 768 × 1024)
    //   md      = od 769 px   (tablet na šírku, napr. 1024 × 768)
    //   side    = od 900 px   (zapína bočný panel „Najpopulárnejšie“)
    //   lg      = od 1025 px  (notebook / desktop, napr. 1440 × 900)
    screens: {
      sm: "481px",
      md: "769px",
      side: "900px",
      lg: "1025px",
    },
    extend: {
      colors: {
        primary: { DEFAULT: "#14213d", soft: "#1f2f55" },
        accent: { DEFAULT: "#0f766e", dark: "#0b5c56" },
        highlight: "#f59e0b",
        surface: "#f5f7fa",
        ink: "#1a1a1a",
        muted: "#4b5563",
        line: "#d5dce7",
      },
      fontFamily: {
        sans: ['"Source Sans 3"', '"Segoe UI"', "system-ui", "-apple-system", "Roboto", "Arial", "sans-serif"],
        head: ['"Space Grotesk"', '"Segoe UI"', "system-ui", "-apple-system", "Roboto", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
