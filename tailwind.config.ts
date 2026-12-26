import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        pleka: {
          primary: "#53A6D8",    // основний синій з гайду
          soft: "#BDE5FF",       // м'який блакитний фон
          tint: "#F2F9FF",       // світлий блакитний для карток
          dark: "#353535",       // основний текст (замість #000000)
          muted: "#667085",      // другорядний текст
        },
      },
      fontFamily: {
        sans: ["var(--font-montserrat)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 8px 24px rgba(83, 166, 216, 0.15)",
        btn: "0 6px 16px rgba(83, 166, 216, 0.25)",
      },
      borderRadius: {
        card: "24px",
      },
    },
  },
  plugins: [],
};
export default config;