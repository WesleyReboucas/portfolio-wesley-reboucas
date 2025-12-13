import { createContext, useContext } from "react";

export type Theme = "dark" | "light" | "system";
export type Brand =
  | "yellow"
  | "blue"
  | "green"
  | "white"
  | "orange"
  | "red"
  | "pink"
  | "violet";

export const AVAILABLE_BRANDS: Brand[] = [
  "yellow",
  "blue",
  "green",
  "white",
  "orange",
  "red",
  "pink",
  "violet",
];

export type ThemeProviderState = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  brand: Brand;
  setBrand: (brand: Brand) => void;
};

export const ThemeProviderContext = createContext<
  ThemeProviderState | undefined
>(undefined);

export function useTheme() {
  const ctx = useContext(ThemeProviderContext);
  if (!ctx) throw new Error("useTheme must be used within a ThemeProvider");
  return ctx;
}
