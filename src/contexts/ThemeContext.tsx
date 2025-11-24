"use client";

import { saveTheme } from "@/lib/cookies";
import { Theme, toggleTheme as toggleThemeUtil } from "@/lib/theme";
import { createContext, ReactNode, useContext, useState } from "react";

type ThemeCtx = {
  theme: Theme;
  toggleTheme(): void;
};

const Context = createContext<ThemeCtx>({
  theme: Theme.Light,
  toggleTheme: () => {},
});

export const ThemeProvider = ({
  children,
  initialTheme,
}: {
  children: ReactNode;
  initialTheme?: Theme;
}) => {
  const [theme, setTheme] = useState<Theme>(
    initialTheme === Theme.Dark ? Theme.Dark : Theme.Light
  );

  const toggleTheme = () => {
    const next = toggleThemeUtil(theme);

    document.documentElement.setAttribute("data-theme", next);

    setTheme(next);
    saveTheme(next);
  };

  return (
    <Context.Provider value={{ theme, toggleTheme }}>
      {children}
    </Context.Provider>
  );
};

export const useTheme = () => useContext(Context);
