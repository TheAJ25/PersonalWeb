import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      xs: "375px",
      ...defaultTheme.screens,
    },
    extend: {
      colors: {
        background: "var(--background)",
        "secondary-background": "var(--secondary-background)",
        "card-inner": "var(--card-inner)",
        foreground: "var(--foreground)",
        main: "var(--main)",
        "main-foreground": "var(--main-foreground)",
        border: "var(--border)",
        stone: "#DED2BD",
        offwhite: "#F6EFE2",
        surface: "#E4D7C0",
        accent: "#FF5E1A",
        ink: "#181410",
      },
      borderRadius: {
        base: "6px",
      },
      boxShadow: {
        shadow: "4px 4px 0px 0px var(--shadow-color)",
        "shadow-sm": "2px 2px 0px 0px var(--shadow-color)",
        "shadow-lg": "6px 6px 0px 0px var(--shadow-color)",
      },
      translate: {
        boxShadowX: "4px",
        boxShadowY: "4px",
        reverseBoxShadowX: "-4px",
        reverseBoxShadowY: "-4px",
      },
      fontFamily: {
        pixel: ['"Pixelify Sans"', "monospace"],
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-100%)" },
        },
        marquee2: {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0%)" },
        },
      },
      animation: {
        marquee: "marquee 24s linear infinite",
        marquee2: "marquee2 24s linear infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
