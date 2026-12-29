"use client";

import { useState } from "react";
import ThemeIcon from "./ThemeIcon";
import { saveTheme } from "./theme";
import type { Theme } from "./theme";

export default function ThemeButton({ theme: savedTheme }: { theme: Theme }) {
  const [theme, setTheme] = useState(savedTheme);
  const [clicked, setClicked] = useState(false);

  function changeTheme() {
    const newTheme = theme === "dark" ? "light" : "dark";

    setClicked(true);
    setTheme(newTheme);

    if (document.startViewTransition) document.startViewTransition(() => saveTheme(newTheme));
    else saveTheme(newTheme);
  }

  return (
    <button type="button" role="switch" aria-checked={theme === "dark"} aria-label="Тёмная тема" onClick={changeTheme} className={clicked ? "theme-button clicked" : "theme-button"}>
      <span key={theme} className={"theme-" + theme}>
        <span className="theme-text theme-text-light">День</span>
        <span className="theme-text theme-text-dark">Ночь</span>
        <span className="theme-glass"><ThemeIcon /></span>
      </span>
    </button>
  );
}
