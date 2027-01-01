import Link from "next/link";
import type { Product } from "../../shared/api/types";
import { показатьКоличество } from "../../shared/lib/format";
import Boxes from "../../shared/ui/Boxes";

const places = 8;
const boxesInPlace = 12;

export default function ProductRack({ products }: { products: Product[] }) {
  const list = products.slice(0, places);
  const biggest = Math.max(...list.map((product) => product.warehouseQty), 1);

  return (
    <section className="rack" aria-label="Стеллаж: чем больше товара, тем больше коробок">
      {list.map((product) => (
        <Link key={product.id} href={"/products/" + product.id} className="rack-place">
          <Boxes place="rack" count={Math.ceil((product.warehouseQty / biggest) * boxesInPlace)} />
          <span className="rack-text">
            <b>{product.name}</b>
            <span>{product.warehouseQty > 0 ? показатьКоличество(product.warehouseQty) : "Нет на складе"}</span>
          </span>
        </Link>
      ))}
    </section>
  );
}
