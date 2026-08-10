import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

type ThemeMode = "light" | "dark";

interface ThemeState {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  toggle: () => void;
}

const getInitialTheme = (): ThemeMode => "light";

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      mode: getInitialTheme(),
      setMode: (mode) => {
        const root = document.documentElement;
        if (mode === "dark") root.classList.add("dark");
        else root.classList.remove("dark");
        set({ mode });
      },
      toggle: () => {
        const next = get().mode === "dark" ? "light" : "dark";
        get().setMode(next);
      },
    }),
    {
      name: "epure-theme",
      storage: createJSONStorage(() => localStorage),
    }
  )
);