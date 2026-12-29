export type Theme = "light" | "dark";

export function saveTheme(theme: Theme) {
  document.cookie = "theme=" + theme + "; path=/; max-age=31536000";
  document.documentElement.dataset.theme = theme;
}
