"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type ChatkareTheme = "day" | "night";

interface ThemeContextValue {
  theme: ChatkareTheme;
  toggleTheme: () => void;
  setTheme: (theme: ChatkareTheme) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "day",
  toggleTheme: () => {},
  setTheme: () => {},
});

const STORAGE_KEY = "desi-chatkare-theme";

/**
 * Client-side Day Chaat / Night Tandoor theme provider.
 * Applies `data-theme="day" | "night"` on `<html>` after mount to avoid SSR hydration mismatches.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ChatkareTheme>("day");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "night" || saved === "day") {
        setThemeState(saved);
        document.documentElement.setAttribute("data-theme", saved);
      } else {
        document.documentElement.setAttribute("data-theme", "day");
      }
    } catch {
      document.documentElement.setAttribute("data-theme", "day");
    }
  }, []);

  const setTheme = (next: ChatkareTheme) => {
    setThemeState(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors in private browsing
    }
  };

  const toggleTheme = () => {
    setTheme(theme === "day" ? "night" : "day");
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
