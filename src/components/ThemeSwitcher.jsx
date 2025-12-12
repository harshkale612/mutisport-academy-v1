import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "../contexts/ThemeContext.jsx";

const themes = [
  { id: "theme-dark", label: "Dark", icon: "🌙" },
  { id: "theme-light", label: "Light", icon: "☀️" },
  { id: "theme-vibrant", label: "Vibrant", icon: "🔮" },
];

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  return (
    <div className="fixed right-4 bottom-4 z-40">
      <div className="glass gradient-border p-2 flex flex-wrap items-center gap-2 max-w-[300px] justify-end rounded-2xl">
        {themes.map((t) => (
          <motion.button
            key={t.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setTheme(t.id)}
            className={`px-3 py-2 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-all ${theme === t.id
              ? "bg-white/10 text-white shadow-lg ring-1 ring-white/20"
              : "text-[var(--muted)] hover:bg-white/5 hover:text-white"
              }`}
            title={t.label}
          >
            <span>{t.icon}</span>
            <span className="hidden sm:inline">{t.label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

