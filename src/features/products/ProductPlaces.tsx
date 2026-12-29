import type { ProductDetails } from "../../shared/api/types";
import { showQty } from "../../shared/lib/format";

export default function ProductPlaces({ product }: { product: ProductDetails }) {
  const all = product.warehouseQty + product.shopsQty;

  return (
    <section className="panel">
      <div className="panel-top">
        <h2>Где товар</h2>
        <p className="text-sm text-gray">Всего {showQty(all)}</p>
      </div>

      <div className="place">
        <span>Склад</span>
        <span>{showQty(product.warehouseQty)}</span>
        <progress value={product.warehouseQty} max={all} aria-hidden="true" />
      </div>

      {product.shops.map((item) => (
        <div key={item.shop.id} className="place">
          <span>{item.shop.name}</span>
          <span>{showQty(item.quantity)}</span>
          <progress value={item.quantity} max={all} aria-hidden="true" />
        </div>
      ))}
    </section>
  );
}
