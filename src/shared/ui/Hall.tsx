import type { ReactNode } from "react";
import Boxes from "./Boxes";

type Props = {
  photo: "dock" | "pallet" | "orders" | "road" | "high" | "low" | "batch" | "return" | "link";
  quantity?: number;
  children: ReactNode;
};

export default function Hall({ photo, quantity = 0, children }: Props) {
  const boxes = Math.min(Math.ceil(Math.sqrt(quantity)), 16);

  return (
    <section className="hall">
      <div className="hall-photo" aria-hidden="true">
        <div className={"hall-stage hall-" + photo}><Boxes place="pallet" count={boxes} /></div>
      </div>
      {children}
    </section>
  );
}
