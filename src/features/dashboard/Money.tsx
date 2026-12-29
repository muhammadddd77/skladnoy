import { useEffect, useState } from "react";
import { showMoney } from "../../shared/lib/format";

const steps = 85;

export default function Money({ money, withSign }: { money: number; withSign?: boolean }) {
  const [now, setNow] = useState(0);

  useEffect(() => {
    let step = 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) step = steps - 1;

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

  const [dollars, cents] = showMoney(Math.abs(now)).split(",");

  return <>{sign}{dollars}<small>,{cents}</small></>;
}
