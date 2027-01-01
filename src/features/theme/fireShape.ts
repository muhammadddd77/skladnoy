import type { Theme } from "./theme";

export type Point = { x: number; y: number };

export const circle = Math.PI * 2;
export const pointCount = 180;

export function взятьЧасть(time: number, start: number, end: number) {
  const part = (time - start) / (end - start);
  return Math.min(Math.max(part, 0), 1);
}

export function взятьЦентр(button: DOMRect, theme: Theme, time: number) {
  const left = button.left + button.height / 2;
  const right = button.right - button.height / 2;
  let part = взятьЧасть(time, 0.42, 0.68);

  if (theme === "light") part = 1 - взятьЧасть(time, 0.14, 0.34);
  return { x: right + (left - right) * part, y: button.top + button.height / 2 };
}

export function взятьТочку(center: Point, angle: number, distance: number) {
  return { x: center.x + Math.cos(angle) * distance, y: center.y + Math.sin(angle) * distance };
}

export function взятьРадиус(theme: Theme, time: number) {
  const full = Math.hypot(innerWidth, innerHeight) * 1.3;

  if (theme === "dark") return full * (1 - взятьЧасть(time, 0.02, 0.62)) ** 2;
  return full * взятьЧасть(time, 0.36, 0.9) ** 2;
}

export function взятьКрай(center: Point, radius: number, time: number, waves = 0, move = 0) {
  const points: Point[] = [];

  for (let i = 0; i <= pointCount; i++) {
    const angle = (i / pointCount) * circle;
    const wave = Math.sin(angle * 3 + time * 5) * 0.12 + Math.sin(angle * 5 - time * 7) * 0.05 + Math.sin(angle * 11 + time * 9) * 0.015;
    const distance = radius * (1 + wave) + Math.sin(angle * waves - time * 14) * move;

    points.push(взятьТочку(center, angle, distance));
  }

  return points;
}
