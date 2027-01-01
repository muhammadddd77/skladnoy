"use client";

import { useEffect, useState } from "react";
import { показатьДоллары } from "../../shared/lib/format";

const steps = 85;

type Props = {
  money: number;
  withSign?: boolean;
};

export default function Money({ money, withSign }: Props) {
  const [now, setNow] = useState(0);

  useEffect(() => {
    const noMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let step = noMotion ? steps - 1 : 0;

    const timer = setInterval(() => {
      step++;
      const left = 1 - step / steps;
      setNow(money - money * left ** 4);
      if (step === steps) clearInterval(timer);
    }, 16);

    return () => clearInterval(timer);
  }, [money]);

  let sign = "";
  if (now < 0) sign = "−";
  if (now > 0 && withSign) sign = "+";

  return <>{sign}{показатьДоллары(Math.abs(now))}</>;
}
