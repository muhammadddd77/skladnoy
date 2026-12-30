import type { Theme } from "./theme";

type Point = { x: number; y: number };
type Spark = { angle: number; distance: number; speed: number };

const fullTime = 1700;
const pointCount = 180;
const sparkCount = 240;
const circle = Math.PI * 2;

const fireLines = [
  { width: 14, color: "rgb(255 138 44 / 0.55)", waves: 17, move: 6 },
  { width: 8, color: "rgb(255 178 76 / 0.9)", waves: 23, move: 7 },
  { width: 6, color: "rgb(255 214 130 / 0.95)", waves: 31, move: 6 },
  { width: 4, color: "#fff4cf", waves: 19, move: 5 },
];

export function addCanvas() {
  const canvas = document.createElement("canvas");
  canvas.className = "theme-fire";
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  document.body.append(canvas);
  return canvas;
}

export function startFire(canvas: HTMLCanvasElement, button: DOMRect, theme: Theme) {
  const paint = canvas.getContext("2d")!;
  const sparks = Array.from({ length: sparkCount }, getSpark);
  const burning = burnPage(button, theme);

  paint.lineCap = "round";

  function drawFrame() {
    if (burning.playState === "finished") return;
    const time = Number(burning.currentTime) / fullTime;

    const center = getCenter(button, theme, time);
    const radius = getRadius(theme, time);

    paint.clearRect(0, 0, canvas.width, canvas.height);
    if (theme === "light") drawRings(paint, center, time);
    if (radius > 0) drawFire(paint, center, radius, time);
    drawSparks(paint, center, radius, sparks, theme, time);
    drawFlash(paint, center, theme, time);

    requestAnimationFrame(drawFrame);
  }

  drawFrame();
}

function burnPage(button: DOMRect, theme: Theme) {
  const frames = [];

  for (let i = 0; i <= 60; i++) {
    const time = i / 60;
    const points = getEdge(getCenter(button, theme, time), getRadius(theme, time), time);
    frames.push("polygon(" + points.map((point) => point.x + "px " + point.y + "px").join() + ")");
  }

  const page = theme === "dark" ? "old" : "new";
  return document.documentElement.animate({ clipPath: frames }, { duration: fullTime, pseudoElement: "::view-transition-" + page + "(root)" });
}

function getPart(time: number, start: number, end: number) {
  const part = (time - start) / (end - start);
  return Math.min(Math.max(part, 0), 1);
}

function getCenter(button: DOMRect, theme: Theme, time: number) {
  const left = button.left + button.height / 2;
  const right = button.right - button.height / 2;
  let part = getPart(time, 0.42, 0.68);

  if (theme === "light") part = 1 - getPart(time, 0.14, 0.34);
  return { x: right + (left - right) * part, y: button.top + button.height / 2 };
}

function getPoint(center: Point, angle: number, distance: number) {
  return { x: center.x + Math.cos(angle) * distance, y: center.y + Math.sin(angle) * distance };
}

function getRadius(theme: Theme, time: number) {
  const full = Math.hypot(innerWidth, innerHeight) * 1.3;

  if (theme === "dark") return full * (1 - getPart(time, 0.02, 0.62)) ** 2;
  return full * getPart(time, 0.36, 0.9) ** 2;
}

function getEdge(center: Point, radius: number, time: number, waves = 0, move = 0) {
  const points: Point[] = [];

  for (let i = 0; i <= pointCount; i++) {
    const angle = (i / pointCount) * circle;
    const wave = Math.sin(angle * 3 + time * 5) * 0.12 + Math.sin(angle * 5 - time * 7) * 0.05 + Math.sin(angle * 11 + time * 9) * 0.015;
    const distance = radius * (1 + wave) + Math.sin(angle * waves - time * 14) * move;

    points.push(getPoint(center, angle, distance));
  }

  return points;
}

function drawFire(paint: CanvasRenderingContext2D, center: Point, radius: number, time: number) {
  const size = Math.min(radius / 160, 1);

  paint.strokeStyle = "rgb(170 76 24 / 0.12)";

  for (let i = 1; i <= 7; i++) {
    const width = i * 13 * size;
    paint.lineWidth = width;
    paint.beginPath();
    for (const point of getEdge(center, radius + width / 2, time)) paint.lineTo(point.x, point.y);
    paint.stroke();
  }

  for (const line of fireLines) {
    const points = getEdge(center, radius, time, line.waves, line.move * size);
    paint.strokeStyle = line.color;

    for (let i = 0; i < pointCount; i++) {
      const thick = Math.abs(Math.sin((i / pointCount) * circle * line.waves + time * 10));
      paint.lineWidth = line.width * size * (0.3 + 0.7 * thick);
      drawLine(paint, points[i], points[i + 1]);
    }
  }
}

function drawLine(paint: CanvasRenderingContext2D, from: Point, to: Point) {
  paint.beginPath();
  paint.moveTo(from.x, from.y);
  paint.lineTo(to.x, to.y);
  paint.stroke();
}

function getSpark(): Spark {
  return { angle: Math.random() * circle, distance: 60 + Math.random() ** 2 * innerWidth * 0.7, speed: 0.6 + Math.random() };
}

function getSparkPoint(center: Point, spark: Spark, theme: Theme, time: number) {
  let angle = spark.angle + time * time * 5 * spark.speed;
  let distance = spark.distance * (1 - getPart(time, 0, 0.75) * 0.85);

  if (theme === "light" && time < 0.35) {
    const pull = getPart(time, 0, 0.35);
    angle = spark.angle + pull * pull * 3;
    distance = spark.distance * (1 - pull * pull);
  }

  if (theme === "light" && time >= 0.35) {
    angle = spark.angle;
    distance = spark.distance * (1 - (1 - getPart(time, 0.35, 1)) ** 3);
  }

  return getPoint(center, angle, distance);
}

function drawSparks(paint: CanvasRenderingContext2D, center: Point, radius: number, sparks: Spark[], theme: Theme, time: number) {
  paint.globalAlpha = getPart(time, 0, 0.1) * (1 - getPart(time, 0.75, 1));

  for (const spark of sparks) {
    const point = getSparkPoint(center, spark, theme, time);
    const tail = getSparkPoint(center, spark, theme, time - 0.012);
    const isInside = Math.hypot(point.x - center.x, point.y - center.y) < radius;

    paint.strokeStyle = isInside ? "#b9812a" : "#ffe9b8";
    paint.lineWidth = spark.speed * 1.4;
    drawLine(paint, tail, point);
  }

  paint.globalAlpha = 1;
}

function drawRings(paint: CanvasRenderingContext2D, center: Point, time: number) {
  const part = getPart(time, 0.36, 0.95);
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

function drawFlash(paint: CanvasRenderingContext2D, center: Point, theme: Theme, time: number) {
  let power = getPart(time, 0.27, 0.36) * (1 - getPart(time, 0.38, 0.62));
  let size = 150;

  if (theme === "dark") {
    power = getPart(time, 0.36, 0.44) * (1 - getPart(time, 0.44, 0.56));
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
