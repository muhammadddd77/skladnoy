"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { addCanvas, startFire } from "./fire";
import { saveTheme } from "./theme";
import type { Theme } from "./theme";

export default function ThemeButton({ theme: savedTheme }: { theme: Theme }) {
  const button = useRef<HTMLButtonElement>(null);
  const [theme, setTheme] = useState(savedTheme);
  const [clicked, setClicked] = useState(false);

  const isDark = theme === "dark";
  const newTheme = isDark ? "light" : "dark";

  function changeTheme() {
    saveTheme(newTheme);
    setTheme(newTheme);
  }

  function changeWithFire() {
    const noMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isBurning = document.querySelector(".theme-fire");

    if (isBurning) return;
    if (noMotion || !document.startViewTransition) return changeTheme();

    const canvas = addCanvas();
    setClicked(true);

    const transition = document.startViewTransition(() => flushSync(changeTheme));
    transition.ready.then(() => startFire(canvas, button.current!.getBoundingClientRect(), newTheme)).catch(() => {});
    transition.finished.finally(() => canvas.remove());
  }

  return (
    <button ref={button} type="button" role="switch" aria-checked={isDark} aria-label="Тёмная тема" onClick={changeWithFire} className={clicked ? "theme-button clicked" : "theme-button"}>
      <span className="theme-sky">
        <span key={theme} className={"theme-sun theme-sun-" + theme} />
        <span className={"theme-hole theme-hole-" + theme} />
      </span>
    </button>
  );
}
