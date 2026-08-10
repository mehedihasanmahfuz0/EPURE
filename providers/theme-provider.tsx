"use client";

import { useEffect, type ReactNode } from "react";
import { useThemeStore } from "@/stores/theme";

export function ThemeProvider({ children }: { children: ReactNode }) {
  const mode = useThemeStore((s) => s.mode);

  useEffect(() => {
    const root = document.documentElement;
    if (mode === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
  }, [mode]);

  return <>{children}</>;
}