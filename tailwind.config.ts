import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        inter: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        display: ["var(--font-display)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        // Rebrand 2026: nero, lime (mai come testo su bianco), carta, grigio.
        ink: "#0A0A0A",
        lime: { DEFAULT: "#CCFF4D" },
        paper: "#F6F6F1",
        grey: "#525252",
        hair: "#E5E5E0",
        background: "var(--background)",
        foreground: "var(--foreground)",
        gray: {
          50: "#FAFAFA",
          100: "#F5F5F5",
          200: "#E5E5E5",
          300: "#D4D4D4",
          400: "#A3A3A3",
          500: "#737373",
          600: "#525252",
          700: "#404040",
          800: "#262626",
          900: "#171717",
          950: "#0A0A0A",
        },
        // Era indigo (#6366F1): ora inchiostro, come il resto del rebrand.
        brand: {
          DEFAULT: "#0A0A0A",
          hover: "#262626",
          light: "#F6F6F1",
        },
        success: {
          DEFAULT: "#0A0A0A",
          light: "#CCFF4D",
        },
        error: {
          DEFAULT: "#B42318",
          light: "#FFFFFF",
        },
        warning: {
          DEFAULT: "#0A0A0A",
          light: "#F6F6F1",
        },
      },
      borderRadius: {
        sm: "4px",
        DEFAULT: "6px",
        md: "6px",
        lg: "8px",
        xl: "12px",
      },
      boxShadow: {
        xs: "0 1px 2px rgba(0,0,0,0.04)",
        sm: "0 1px 3px rgba(0,0,0,0.08)",
        DEFAULT: "0 1px 3px rgba(0,0,0,0.08)",
        md: "0 2px 6px rgba(0,0,0,0.08)",
        notion: "0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)",
      },
      animation: {
        "fade-in": "fadeIn 0.2s ease-in-out",
        "slide-down": "slideDown 0.25s ease-out",
        "slide-up": "slideUp 0.25s ease-out",
        shimmer: "shimmer 1.5s infinite",
        "bar-fill": "barFill 0.6s ease-out forwards",
        "spin-slow": "spin 2s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideDown: {
          "0%": { opacity: "0", transform: "translateY(-8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        barFill: {
          "0%": { width: "0%" },
          "100%": { width: "var(--bar-width, 100%)" },
        },
      },
      transitionDuration: {
        DEFAULT: "150ms",
      },
    },
  },
  plugins: [],
};

export default config;
