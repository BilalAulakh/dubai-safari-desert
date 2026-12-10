"use client";

import { useTheme } from "./ThemeProvider";
import { Sun, Moon } from "lucide-react";

interface ThemeToggleProps {
  // "onDark" for dark bars; default follows the page theme (site header, admin)
  variant?: "default" | "onDark";
  /** No border, for use inside a grouped pill (site header) */
  bare?: boolean;
}

// The icon is chosen by CSS from the `dark` class that the inline script in app/layout.tsx sets
// before paint, so the button never renders empty (before JS loads) and never mismatches on hydration.
export default function ThemeToggle({ variant = "default", bare = false }: ThemeToggleProps) {
  const { toggleTheme } = useTheme();

  const shape = `flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-200 ${bare ? "" : "border"}`;
  const look = bare
    ? variant === "onDark"
      ? "text-white hover:bg-white/15 hover:text-amber-300"
      : "text-ink/70 hover:bg-brand-50 hover:text-brand-500 dark:hover:bg-white/10"
    : variant === "onDark"
      ? "border-white/15 text-sand-50/85 hover:border-amber-300/60 hover:text-amber-300"
      : "border-line bg-surface text-ink hover:border-amber-500";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`${shape} ${look}`}
      title="Switch between light and dark mode"
      aria-label="Toggle Light and Dark Mode"
      id="theme-toggle-btn"
    >
      <Moon className="h-4 w-4 dark:hidden" aria-hidden="true" />
      <Sun className="hidden h-4 w-4 dark:block" aria-hidden="true" />
    </button>
  );
}
