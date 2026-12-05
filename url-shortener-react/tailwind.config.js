/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0a0a0f",
        "bg-2": "#111118",
        "bg-3": "#18181f",
        surface: "#1e1e28",
        "surface-2": "#252532",
        border: "#2e2e3d",
        "border-bright": "#3d3d54",
        accent: "#6c63ff",
        "accent-2": "#ff6b6b",
        "accent-3": "#00d9a0",
        textMain: "#e8e8f0",
        textMuted: "#8888a0",
        textDim: "#555568",
        // legacy compat
        btnColor: "#6c63ff",
        linkColor: "#8b82ff",
        navbarColor: "#0a0a0f",
      },
      backgroundImage: {
        "custom-gradient": "linear-gradient(135deg, #6c63ff 0%, #8b73ff 100%)",
        "custom-gradient-2": "linear-gradient(135deg, #ff6b6b, #ff9a9a)",
        "card-gradient": "linear-gradient(135deg, #1e1e28, #252532)",
        "hero-glow": "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(108,99,255,0.25) 0%, transparent 70%)",
        "grid-pattern": "linear-gradient(#2e2e3d 1px, transparent 1px), linear-gradient(90deg, #2e2e3d 1px, transparent 1px)",
      },
      backgroundSize: {
        "grid": "40px 40px",
      },
      fontFamily: {
        syne: ["Syne", "sans-serif"],
        mono: ["Space Mono", "monospace"],
        sans: ["DM Sans", "sans-serif"],
        roboto: ["DM Sans", "sans-serif"],
        montserrat: ["Syne", "sans-serif"],
      },
      boxShadow: {
        custom: "0 0 40px rgba(108, 99, 255, 0.08), 0 4px 30px rgba(0,0,0,0.5)",
        right: "10px 0px 10px -5px rgba(0, 0, 0, 0.5)",
        glow: "0 0 40px rgba(108, 99, 255, 0.2)",
        "glow-red": "0 0 30px rgba(255, 107, 107, 0.2)",
      },
      animation: {
        "spin-slow": "spin 8s linear infinite",
      },
    },
  },
  plugins: [],
};
