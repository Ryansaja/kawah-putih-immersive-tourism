import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";
const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}", "./messages/**/*.json"],
  theme: {
    container: { center: true, padding: "1rem", screens: { "2xl": "1280px" } },
    extend: {
      colors: {
        crater: { turquoise: "#35D1C8", cyan: "#8FE8E0", white: "#F6F4EA", mist: "#B7C4C4", grey: "#657474", forest: "#123C2E", moss: "#2F6B4F", gold: "#F2B84B", sunrise: "#F07654", obsidian: "#071511" },
        border: "hsl(var(--border))", background: "hsl(var(--background))", foreground: "hsl(var(--foreground))", card: "hsl(var(--card))", muted: "hsl(var(--muted))", mutedForeground: "hsl(var(--muted-foreground))"
      },
      fontFamily: { serif: ["var(--font-cinzel)", "Georgia", "serif"], sans: ["var(--font-inter)", "system-ui", "sans-serif"] },
      boxShadow: { cinematic: "0 40px 100px -40px rgba(7,21,17,.65)", glow: "0 0 80px rgba(53,209,200,.28)" },
      backgroundImage: {
        hero: "radial-gradient(circle at 50% 15%, rgba(53,209,200,.35), transparent 30rem), linear-gradient(180deg, rgba(7,21,17,.15), rgba(7,21,17,.88))",
        topography: "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)"
      },
      keyframes: {
        fog: { "0%": { transform: "translateX(-10%) scale(1)", opacity: ".35" }, "50%": { opacity: ".75" }, "100%": { transform: "translateX(10%) scale(1.08)", opacity: ".35" } },
        kenburns: { "0%": { transform: "scale(1)" }, "100%": { transform: "scale(1.12)" } },
        bounceSoft: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(10px)" } },
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } }
      },
      animation: { fog: "fog 16s ease-in-out infinite alternate", kenburns: "kenburns 22s ease-in-out infinite alternate", bounceSoft: "bounceSoft 1.8s ease-in-out infinite", marquee: "marquee 28s linear infinite" }
    }
  },
  plugins: [animate]
};
export default config;
