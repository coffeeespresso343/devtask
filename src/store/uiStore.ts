import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Theme = "light" | "dark";

interface UiState {
  theme: Theme;
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;
}

const apply = (t: Theme) => {
  document.documentElement.dataset.theme = t;
};

export const useUiStore = create<UiState>()(
  persist(
    (set, get) => ({
      theme: "dark",
      setTheme: (theme) => {
        apply(theme);
        set({ theme });
      },
      toggleTheme: () =>
        get().setTheme(get().theme === "dark" ? "light" : "dark"),
    }),
    {
      name: "devtask-ui",
      onRehydrateStorage: () => (state) => {
        if (state) apply(state.theme);
      },
    },
  ),
);
