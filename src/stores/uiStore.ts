import { create } from "zustand";
import { persist } from "zustand/middleware";

type Theme = "dark" | "light";

interface UiState {
	theme: Theme;
	toggleTheme: () => void;
}

export const useUiStore = create<UiState>()(
	persist(
		(set, get) => ({
			theme: "dark",
			toggleTheme: () => {
				const next = get().theme === "dark" ? "light" : "dark";
				document.documentElement.setAttribute("data-theme", next);
				set({ theme: next });
			},
		}),
		{
			name: "ui-store",
			onRehydrateStorage: () => (state) => {
				if (state?.theme) {
					document.documentElement.setAttribute(
						"data-theme",
						state.theme,
					);
				}
			},
		},
	),
);
