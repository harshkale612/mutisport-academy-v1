/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        "cinema-base": "var(--bg)",
        "cinema-surface": "var(--surface)",
        "cinema-surface-muted": "var(--surface-muted)",
        "cinema-glow": "rgba(var(--gradient-1), 0.1)",
        "cinema-blue": "rgb(var(--gradient-1))",
        "cinema-green": "rgb(var(--gradient-3))",
        "cinema-orange": "rgb(var(--gradient-2))",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        glow: "0 0 20px rgba(0,0,0,0.35)",
        "glow-strong": "0 0 40px rgba(0,0,0,0.55)",
        "glass-card": "0 10px 45px rgba(3,7,18,0.55)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "vignette": "radial-gradient(circle at 20% 20%, rgba(58,184,255,0.15), transparent 45%), radial-gradient(circle at 80% 0%, rgba(255,106,61,0.12), transparent 35%)",
      },
      dropShadow: {
        neon: "0 0 25px rgba(58,184,255,0.45)",
      },
      fontFamily: {
        display: ["'Segoe UI'", "Inter", "system-ui", "sans-serif"],
      },
    }
  },
  plugins: []
}

