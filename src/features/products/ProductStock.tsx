import { showQty } from "../../shared/lib/format";

const few = 20;

export default function ProductStock({ quantity }: { quantity: number }) {
  return (
    <>
      {showQty(quantity)}
      {quantity === 0 && <span className="nothing">нет</span>}
      {quantity > 0 && quantity < few && <span className="few">мало</span>}
    </>
  );
}
