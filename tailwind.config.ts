import typography from "@tailwindcss/typography";
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: "#000418",
        dusk: "#141e38",
        mist: "#b3ceff",
        steel: "#40517a",
        line: "#2a354f",
        ink: "#06050a",
        peach: "#fdd8a4",
        mauve: "#9d7381",
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
        slab: ["var(--font-roboto-slab)", "Georgia", "serif"],
      },
      maxWidth: { wide: "1056px" },
    },
  },
  plugins: [typography],
};

export default config;
