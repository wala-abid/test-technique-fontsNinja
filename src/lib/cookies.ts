import { Theme } from "./theme";

export const THEME_COOKIE = "theme";

export const saveTheme = (theme: Theme) => {
  const maxAge = 24 * 60 * 60;
  document.cookie = `${THEME_COOKIE}=${theme}; path=/; max-age=${maxAge}; samesite=lax`;
};

export const readThemeClient = (): Theme | undefined => {
  if (typeof document === "undefined") return undefined;

  const cookies = document.cookie.split("; ");
  const themeCookie = cookies.find((cookie) =>
    cookie.startsWith(`${THEME_COOKIE}=`)
  );

  if (!themeCookie) return undefined;

  return themeCookie.split("=")[1] as Theme | undefined;
};
