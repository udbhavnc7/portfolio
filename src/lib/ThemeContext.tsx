import { createContext, useContext, useLayoutEffect, useMemo, useState, type ReactNode } from "react";
import { applyThemeVars, DEFAULT_THEME_ID, getTheme, type ThemeId, type ThemeSpec } from "./themes";

const STORAGE_KEY = "unc-theme";

interface ThemeContextValue {
  theme: ThemeSpec;
  themeId: ThemeId;
  setThemeId: (id: ThemeId) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function readInitialTheme(): ThemeId {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return getTheme(saved).id;
  } catch {
    // ignore storage errors
  }
  return DEFAULT_THEME_ID;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeId, setThemeIdState] = useState<ThemeId>(readInitialTheme);
  const theme = useMemo(() => getTheme(themeId), [themeId]);

  useLayoutEffect(() => {
    applyThemeVars(theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme.id);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      themeId: theme.id,
      setThemeId: setThemeIdState,
    }),
    [theme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}
