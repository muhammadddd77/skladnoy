import { circle, взятьКрай, взятьЧасть, pointCount } from "./fireShape";
import type { Point } from "./fireShape";
import { взятьТочкуИскры } from "./sparks";
import type { Spark } from "./sparks";
import type { Theme } from "./theme";

const fireLines = [
  { width: 14, color: "rgb(255 138 44 / 0.55)", waves: 17, move: 6 },
  { width: 8, color: "rgb(255 178 76 / 0.9)", waves: 23, move: 7 },
  { width: 6, color: "rgb(255 214 130 / 0.95)", waves: 31, move: 6 },
  { width: 4, color: "#fff4cf", waves: 19, move: 5 },
];

function нарисоватьЛинию(paint: CanvasRenderingContext2D, from: Point, to: Point) {
  paint.beginPath();
  paint.moveTo(from.x, from.y);
  paint.lineTo(to.x, to.y);
  paint.stroke();
}

export function нарисоватьОгонь(paint: CanvasRenderingContext2D, center: Point, radius: number, time: number) {
  const size = Math.min(radius / 160, 1);

  paint.strokeStyle = "rgb(170 76 24 / 0.12)";

  for (let i = 1; i <= 7; i++) {
    const width = i * 13 * size;
    paint.lineWidth = width;
    paint.beginPath();
    for (const point of взятьКрай(center, radius + width / 2, time)) paint.lineTo(point.x, point.y);
    paint.stroke();
  }

  for (const line of fireLines) {
    const points = взятьКрай(center, radius, time, line.waves, line.move * size);
    paint.strokeStyle = line.color;

    for (let i = 0; i < pointCount; i++) {
      const thick = Math.abs(Math.sin((i / pointCount) * circle * line.waves + time * 10));
      paint.lineWidth = line.width * size * (0.3 + 0.7 * thick);
      нарисоватьЛинию(paint, points[i], points[i + 1]);
    }
  }
}

export function нарисоватьИскры(paint: CanvasRenderingContext2D, center: Point, radius: number, sparks: Spark[], theme: Theme, time: number) {
  paint.globalAlpha = взятьЧасть(time, 0, 0.1) * (1 - взятьЧасть(time, 0.75, 1));

  for (const spark of sparks) {
    const point = взятьТочкуИскры(center, spark, theme, time);
    const tail = взятьТочкуИскры(center, spark, theme, time - 0.012);
    const isInside = Math.hypot(point.x - center.x, point.y - center.y) < radius;

    paint.strokeStyle = isInside ? "#b9812a" : "#ffe9b8";
    paint.lineWidth = spark.speed * 1.4;
    нарисоватьЛинию(paint, tail, point);
  }

  paint.globalAlpha = 1;
}

export function нарисоватьКольца(paint: CanvasRenderingContext2D, center: Point, time: number) {
  const part = взятьЧасть(time, 0.36, 0.95);
  const size = part * innerWidth * 0.8;

  if (part === 0) return;
  paint.strokeStyle = "rgb(255 232 160 / " + (1 - part) + ")";
  paint.lineWidth = 3;

  for (const height of [1, 0.32, 0.28]) {
    paint.beginPath();
    paint.ellipse(center.x, center.y, size, size * height, 0.25, 0, circle);
    paint.stroke();
  }
}

export function нарисоватьВспышку(paint: CanvasRenderingContext2D, center: Point, theme: Theme, time: number) {
  let power = взятьЧасть(time, 0.27, 0.36) * (1 - взятьЧасть(time, 0.38, 0.62));
  let size = 150;

  if (theme === "dark") {
    power = взятьЧасть(time, 0.36, 0.44) * (1 - взятьЧасть(time, 0.44, 0.56));
    size = 60;
  }

  if (power === 0) return;
  const light = paint.createRadialGradient(center.x, center.y, 0, center.x, center.y, size);
  light.addColorStop(0, "rgb(255 255 245 / " + power + ")");
  light.addColorStop(0.35, "rgb(255 246 205 / " + power + ")");
  light.addColorStop(1, "rgb(255 200 110 / 0)");

  paint.fillStyle = light;
  paint.fillRect(center.x - size, center.y - size, size * 2, size * 2);
}
