export type Theme = "light" | "dark";

export function сохранитьТему(theme: Theme) {
  document.cookie = "theme=" + theme + "; path=/; max-age=31536000";
  document.documentElement.dataset.theme = theme;
}
