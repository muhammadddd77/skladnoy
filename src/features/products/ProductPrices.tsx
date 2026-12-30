import type { ProductDetails } from "../../shared/api/types";
import { showMoney } from "../../shared/lib/format";

function getProfit(price: number, cost: number | null) {
  if (!cost) return "";
  if (price < cost) return "Теряем " + showMoney(cost - price) + " с каждой штуки";
  return "Зарабатываем " + showMoney(price - cost) + " с каждой штуки";
}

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
        <div>
          <p>Для оптовика</p>
          <p className="text-sm text-gray">{getProfit(product.wholesalePrice, product.lastUnitCost)}</p>
        </div>
        <b>{showMoney(product.wholesalePrice)}</b>
      </div>
      <div className="price">
        <div>
          <p>Для магазина</p>
          <p className="text-sm text-gray">{getProfit(product.retailPrice, product.lastUnitCost)}</p>
        </div>
        <b>{showMoney(product.retailPrice)}</b>
      </div>
    </section>
  );
}
