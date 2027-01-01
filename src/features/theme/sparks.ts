import { circle, взятьЧасть, взятьТочку } from "./fireShape";
import type { Point } from "./fireShape";
import type { Theme } from "./theme";

export type Spark = { angle: number; distance: number; speed: number };

const sparkCount = 240;

function взятьИскру(): Spark {
  return { angle: Math.random() * circle, distance: 60 + Math.random() ** 2 * innerWidth * 0.7, speed: 0.6 + Math.random() };
}

export function взятьИскры() {
  const sparks: Spark[] = [];

  for (let i = 0; i < sparkCount; i++) {
    sparks.push(взятьИскру());
  }

  return sparks;
}

export function взятьТочкуИскры(center: Point, spark: Spark, theme: Theme, time: number) {
  let angle = spark.angle + time * time * 5 * spark.speed;
  let distance = spark.distance * (1 - взятьЧасть(time, 0, 0.75) * 0.85);

  if (theme === "light" && time < 0.35) {
    const pull = взятьЧасть(time, 0, 0.35);
    angle = spark.angle + pull * pull * 3;
    distance = spark.distance * (1 - pull * pull);
  }

  if (theme === "light" && time >= 0.35) {
    angle = spark.angle;
    distance = spark.distance * (1 - (1 - взятьЧасть(time, 0.35, 1)) ** 3);
  }

  return взятьТочку(center, angle, distance);
}
