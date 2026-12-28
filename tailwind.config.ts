import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        chillax: ["var(--font-primary)", '"Chillax"', "Arial", "Helvetica", "sans-serif"],
        sans: ["var(--font-primary)", '"Chillax"', "Arial", "Helvetica", "sans-serif"],
        primary: ["var(--font-primary)", '"Chillax"', "Arial", "Helvetica", "sans-serif"],
        display: ["var(--font-primary)", '"Chillax"', "Arial", "Helvetica", "sans-serif"],
        heading: ["var(--font-primary)", '"Chillax"', "Arial", "Helvetica", "sans-serif"],
        body: ["var(--font-primary)", '"Chillax"', "Arial", "Helvetica", "sans-serif"],
        ui: ["var(--font-primary)", '"Chillax"', "Arial", "Helvetica", "sans-serif"],
        debata: ["var(--font-primary)", '"Chillax"', "Arial", "Helvetica", "sans-serif"],
        modernist: ["var(--font-primary)", '"Chillax"', "Arial", "Helvetica", "sans-serif"],
        outfit: ["var(--font-primary)", '"Chillax"', "Arial", "Helvetica", "sans-serif"],
        mono: ["var(--font-primary)", '"Chillax"', "Arial", "Helvetica", "sans-serif"],
      },
      colors: {
        brand: {
          bg: "#050B2E",
          secondary: "#0A1552",
          elevated: "#0F1E6B",
          card: "#FFFFFF",
          periwinkle: "#7F9AD1",
          mist: "#C7D4EF",
          ink: "#070B1E",
          text: "#FFFFFF",
          secondaryText: "#B8C4E4",
          mutedText: "#8C9BC4",
          border: "rgba(255, 255, 255, 0.14)",
          strongBorder: "rgba(255, 255, 255, 0.28)",
          electricBlue: "#1D3FE8",
          brightBlue: "#2845EC",
          cobalt: "#0F2BD8",
          cyan: "#7F9AD1",
          aqua: "#B8C8EB",
          indigo: "#1B36C4",
          violet: "#4B69D6",
          purple: "#0A1552",
        },
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
      },
      backgroundImage: {
        "signature-gradient": "linear-gradient(135deg, #FFFFFF 0%, #D4D4D4 50%, #737373 100%)",
        "signature-gradient-hover": "linear-gradient(135deg, #FFFFFF 0%, #E5E5E5 50%, #A3A3A3 100%)",
      },
      boxShadow: {
        "blue-glow": "0 4px 25px rgba(255, 255, 255, 0.12)",
        "cyan-glow": "0 4px 25px rgba(255, 255, 255, 0.18)",
        "violet-glow": "0 4px 25px rgba(255, 255, 255, 0.1)",
      },
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 30s linear infinite",
      },
      borderRadius: {
        "2xl": "16px",
        "3xl": "24px",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
