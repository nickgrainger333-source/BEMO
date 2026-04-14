import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        '2xs': ['10px', { lineHeight: '14px' }],
        '3xs': ['9px', { lineHeight: '12px' }],
      },
      colors: {
        sapphire: {
          50: "#E9F0FA",
          100: "#C8D9F3",
          200: "#A4BEEA",
          300: "#7EA3E0",
          400: "#5C87D1",
          500: "#05347E",
          600: "#042E73",
          700: "#03265F",
          800: "#021F4E",
          900: "#01143A",
          a100: "#90B8FF",
          a200: "#5C8BFF",
          a400: "#336BFF",
          a700: "#124DFF",
        },
        solar: {
          50: "#FFF3E6",
          100: "#FFD8B0",
          200: "#FFBD80",
          300: "#FFA14F",
          400: "#FF932D",
          500: "#FF8210",
          600: "#F4790C",
          700: "#DB6B09",
          800: "#B85706",
          900: "#8A3E03",
          a100: "#FFD180",
          a200: "#FFAB40",
          a400: "#FF9100",
          a700: "#FF6D00",
        },
        verdant: {
          50: "#EAF7E3",
          100: "#C8EDB7",
          200: "#A1E18C",
          300: "#74D65F",
          400: "#56C83B",
          500: "#4CBB17",
          600: "#43A914",
          700: "#378F10",
          800: "#2C760D",
          900: "#1D5308",
          a100: "#B9FF80",
          a200: "#7FFF3F",
          a400: "#5AFF00",
          a700: "#42E300",
        },
        aqua: {
          50: "#E4FAFB",
          100: "#B8F3F7",
          200: "#8CEBF3",
          300: "#5EE2EE",
          400: "#3ADCEE",
          500: "#21D7E8",
          600: "#1BC0D0",
          700: "#159EAC",
          800: "#0F7C88",
          900: "#095A64",
          a100: "#84FFFF",
          a200: "#18FFFF",
          a400: "#00E5FF",
          a700: "#00B8D4",
        },
        primary: "#05347E",
        secondary: "#FF8210",
        "accent-green": "#4CBB17",
        "accent-cyan": "#21D7E8",
        dark: "#01143A",
        "dark-secondary": "#03265F",
        "dark-tertiary": "#021F4E",
      },
      animation: {
        "fade-in": "fadeIn 0.3s ease-out",
        "slide-up": "slideUp 0.3s ease-out",
        "float": "float 6s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite",
        "gradient": "gradient 8s ease infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(30px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        glow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(14, 58, 138, 0.5)" },
          "50%": { boxShadow: "0 0 40px rgba(14, 58, 138, 0.8)" },
        },
        gradient: {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "mesh-gradient":
          "url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 1440 800%22><defs><filter id=%22noise%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.02%22 numOctaves=%224%22/></filter></defs><rect width=%221440%22 height=%22800%22 fill=%22%230F1419%22 filter=%22url(%23noise)%22/></svg>')",
      },
    },
  },
  plugins: [],
};

export default config;
