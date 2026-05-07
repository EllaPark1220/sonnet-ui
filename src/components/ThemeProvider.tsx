"use client";

/**
 * FR-AUTH-003: ThemeProvider
 * prefers-color-scheme 자동 감지 + 사용자 override (LIGHT/DARK/SYSTEM)
 * matchMedia change 이벤트 watch (SYSTEM 모드에서만)
 */

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

type ColorMode = "LIGHT" | "DARK" | "SYSTEM";

interface ThemeContextValue {
  colorMode: ColorMode;
  setColorMode: (mode: ColorMode) => void;
  resolvedMode: "light" | "dark";
}

const ThemeContext = createContext<ThemeContextValue>({
  colorMode: "SYSTEM",
  setColorMode: () => {},
  resolvedMode: "light",
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [colorMode, setColorModeState] = useState<ColorMode>("SYSTEM");
  const [resolvedMode, setResolvedMode] = useState<"light" | "dark">("light");

  const applyTheme = useCallback((mode: ColorMode) => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const isDark =
      mode === "DARK" || (mode === "SYSTEM" && mq.matches);
    document.documentElement.classList.toggle("dark", isDark);
    setResolvedMode(isDark ? "dark" : "light");
  }, []);

  useEffect(() => {
    const stored = (localStorage.getItem("colorMode") as ColorMode) || "SYSTEM";
    setColorModeState(stored);
    applyTheme(stored);

    // Watch OS-level changes when in SYSTEM mode
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (e: MediaQueryListEvent) => {
      const current = (localStorage.getItem("colorMode") as ColorMode) || "SYSTEM";
      if (current === "SYSTEM") {
        document.documentElement.classList.toggle("dark", e.matches);
        setResolvedMode(e.matches ? "dark" : "light");
      }
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [applyTheme]);

  const setColorMode = useCallback(
    (mode: ColorMode) => {
      setColorModeState(mode);
      localStorage.setItem("colorMode", mode);
      applyTheme(mode);
      // Debounced server sync would go here (500ms)
    },
    [applyTheme]
  );

  return (
    <ThemeContext.Provider value={{ colorMode, setColorMode, resolvedMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
