export enum Theme {
  Light = "light",
  Dark = "dark",
}

export const getInitialTheme = (cookieValue?: string): Theme => {
  if (cookieValue === Theme.Dark) return Theme.Dark;
  return Theme.Light;
};

export const toggleTheme = (curr: Theme): Theme =>
  curr === Theme.Light ? Theme.Dark : Theme.Light;
