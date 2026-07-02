import { Sun, Moon } from "lucide-react";

export default function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === "dark";
  return (
    <button
      onClick={onToggle}
      aria-label="Toggle color theme"
      className="focus-ring relative flex items-center h-9 w-16 rounded-full border border-[var(--color-border)] bg-black/10 dark:bg-white/5 transition-colors"
    >
      <span
        className={`absolute top-1 left-1 h-7 w-7 rounded-full bg-[var(--color-primary)] flex items-center justify-center transition-transform duration-300 ${
          isDark ? "translate-x-0" : "translate-x-7"
        }`}
      >
        {isDark ? <Moon size={14} className="text-[#0F172A]" /> : <Sun size={14} className="text-[#0F172A]" />}
      </span>
    </button>
  );
}
