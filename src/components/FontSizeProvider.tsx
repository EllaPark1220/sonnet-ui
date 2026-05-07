"use client";

/**
 * NF-A11Y-003 / FR-LES-004: FontSizeProvider
 * 글꼴 크기 14px~28px 조정, localStorage 영속화, FOUC 방지
 */

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

const MIN_SIZE = 14;
const MAX_SIZE = 28;
const DEFAULT_SIZE = 16;
const STEP = 2;

interface FontSizeContextValue {
  fontSize: number;
  increase: () => void;
  decrease: () => void;
  canIncrease: boolean;
  canDecrease: boolean;
}

const FontSizeContext = createContext<FontSizeContextValue>({
  fontSize: DEFAULT_SIZE,
  increase: () => {},
  decrease: () => {},
  canIncrease: true,
  canDecrease: true,
});

export function FontSizeProvider({ children }: { children: React.ReactNode }) {
  const [fontSize, setFontSize] = useState(DEFAULT_SIZE);

  useEffect(() => {
    const stored = parseInt(localStorage.getItem("fontSize") || String(DEFAULT_SIZE), 10);
    const clamped = Math.min(MAX_SIZE, Math.max(MIN_SIZE, stored));
    setFontSize(clamped);
    document.documentElement.style.setProperty("--font-size-base", `${clamped}px`);
  }, []);

  const apply = useCallback((size: number) => {
    const clamped = Math.min(MAX_SIZE, Math.max(MIN_SIZE, size));
    setFontSize(clamped);
    localStorage.setItem("fontSize", String(clamped));
    document.documentElement.style.setProperty("--font-size-base", `${clamped}px`);
  }, []);

  const increase = useCallback(() => apply(fontSize + STEP), [fontSize, apply]);
  const decrease = useCallback(() => apply(fontSize - STEP), [fontSize, apply]);

  return (
    <FontSizeContext.Provider
      value={{
        fontSize,
        increase,
        decrease,
        canIncrease: fontSize < MAX_SIZE,
        canDecrease: fontSize > MIN_SIZE,
      }}
    >
      {children}
    </FontSizeContext.Provider>
  );
}

export function useFontSize() {
  return useContext(FontSizeContext);
}
