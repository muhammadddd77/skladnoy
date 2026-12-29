import type { ProductDetails } from "../../shared/api/types";
import { showMoney } from "../../shared/lib/format";

export default function ProductPrices({ product }: { product: ProductDetails }) {
  return (
    <section className="panel">
      <div className="panel-top">
        <h2>Цены за штуку</h2>
      </div>

      <div className="price">
        <div>
          <p>Реальная цена</p>
          <p className="text-sm text-gray">{product.lastUnitCost ? "Из последней партии, вместе с дорогой" : "Появится после первого прихода"}</p>
        </div>
        <b>{product.lastUnitCost ? showMoney(product.lastUnitCost) : "—"}</b>
      </div>
      <div className="price">
        <p>Для оптовика</p>
        <b>{showMoney(product.wholesalePrice)}</b>
      </div>
      <div className="price">
        <p>Для магазина</p>
        <b>{showMoney(product.retailPrice)}</b>
      </div>
    </section>
  );
}
