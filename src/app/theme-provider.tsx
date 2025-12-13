import { useEffect, useState, type PropsWithChildren } from "react";
import {
  ThemeProviderContext,
  type Theme,
  type Brand,
  AVAILABLE_BRANDS,
} from "./theme-context";

type ThemeProviderProps = PropsWithChildren<{
  defaultTheme?: Theme;
  storageKeyTheme?: string;
  defaultBrand?: Brand;
  storageKeyBrand?: string;
}>;

export default function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKeyTheme = "vite-ui-theme",
  defaultBrand = "blue",
  storageKeyBrand = "vite-ui-brand",
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(
    () => (localStorage.getItem(storageKeyTheme) as Theme) || defaultTheme
  );
  const [brand, setBrand] = useState<Brand>(() => {
    const saved = localStorage.getItem(storageKeyBrand) as Brand | null;
    return saved && AVAILABLE_BRANDS.includes(saved as Brand)
      ? (saved as Brand)
      : defaultBrand;
  });

  // aplica tema (light/dark)
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("light", "dark");
    if (theme === "system") {
      const sys = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
      root.classList.add(sys);
    } else {
      root.classList.add(theme);
    }
    localStorage.setItem(storageKeyTheme, theme);
  }, [theme, storageKeyTheme]);

  // aplica brand (data-brand="...")
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-brand", brand);
    localStorage.setItem(storageKeyBrand, brand);
  }, [brand, storageKeyBrand]);

  return (
    <ThemeProviderContext.Provider value={{ theme, setTheme, brand, setBrand }}>
      {children}
    </ThemeProviderContext.Provider>
  );
}
