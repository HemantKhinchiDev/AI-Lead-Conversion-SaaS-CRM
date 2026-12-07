import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  corePlugins: {
    preflight: false,
  },
  theme: {
    extend: {
      colors: {
        tx: "#1f1f1f",
        "tx-secondary": "#3d3d3d",
        "sf-secondary": "#f5f5f5",
        "sr-slate": "#2a2c33",
        "st-secondary": "#f0f0f0",
        "sr-indigo": {
          50: "#fafcff",
          100: "#e8effc",
          200: "#d2dff9",
          300: "#a7c0f1",
          400: "#81a0e9",
          500: "#6a88e2",
          600: "#556adc",
          700: "#4250d5",
          800: "#3333cc",
          900: "#212191",
          950: "#11115b",
        },
      },
      fontFamily: {
        matter: ["var(--font-body)", "Matter", "sans-serif"],
      },
      transitionDuration: {
        350: "350ms",
      },
      zIndex: {
        10000: "10000",
      },
      maxWidth: {
        "width-mx": "1400px",
      },
    },
  },
  plugins: [],
};

export default config;
