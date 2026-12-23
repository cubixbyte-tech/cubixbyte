"use client";
import { createContext, useContext, type ComponentProps } from "react";
export type SectionTheme = "light" | "dark";
const ThemeContext = createContext<SectionTheme>("light");
export const useSectionTheme = () => useContext(ThemeContext);
export function ThemeScope({
  theme,
  children,
  ...props
}: ComponentProps<"div"> & { theme: SectionTheme }) {
  return (
    <ThemeContext.Provider value={theme}>
      <div {...props} data-theme={theme}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}
