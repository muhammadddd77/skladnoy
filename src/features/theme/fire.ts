import { нарисоватьОгонь, нарисоватьВспышку, нарисоватьКольца, нарисоватьИскры } from "./drawFire";
import { взятьЦентр, взятьКрай, взятьРадиус } from "./fireShape";
import { взятьИскры } from "./sparks";
import type { Theme } from "./theme";

const fullTime = 1700;

export function добавитьХолст() {
  const canvas = document.createElement("canvas");
  canvas.className = "theme-fire";
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  document.body.append(canvas);
  return canvas;
}

function сжечьСтраницу(button: DOMRect, theme: Theme) {
  const frames = [];

  for (let i = 0; i <= 60; i++) {
    const time = i / 60;
    const points = взятьКрай(взятьЦентр(button, theme, time), взятьРадиус(theme, time), time);
    frames.push("polygon(" + points.map((point) => point.x + "px " + point.y + "px").join() + ")");
  }

  const page = theme === "dark" ? "old" : "new";
  return document.documentElement.animate({ clipPath: frames }, { duration: fullTime, pseudoElement: "::view-transition-" + page + "(root)" });
}

export function зажечьОгонь(canvas: HTMLCanvasElement, button: DOMRect, theme: Theme) {
  const paint = canvas.getContext("2d")!;
  const sparks = взятьИскры();
  const burning = сжечьСтраницу(button, theme);

  paint.lineCap = "round";

  function нарисоватьКадр() {
    if (burning.playState === "finished") return;
    const time = Number(burning.currentTime) / fullTime;

    const center = взятьЦентр(button, theme, time);
    const radius = взятьРадиус(theme, time);

    paint.clearRect(0, 0, canvas.width, canvas.height);
    if (theme === "light") нарисоватьКольца(paint, center, time);
    if (radius > 0) нарисоватьОгонь(paint, center, radius, time);
    нарисоватьИскры(paint, center, radius, sparks, theme, time);
    нарисоватьВспышку(paint, center, theme, time);

    requestAnimationFrame(нарисоватьКадр);
  }

  нарисоватьКадр();
}
