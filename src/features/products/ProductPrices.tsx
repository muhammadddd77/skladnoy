import type { ProductDetails } from "../../shared/api/types";
import { показатьДеньги } from "../../shared/lib/format";

function взятьПрибыль(price: number, cost: number | null) {
  if (!cost) return "";
  if (price < cost) return "Теряем " + показатьДеньги(cost - price) + " с каждой штуки";
  return "Зарабатываем " + показатьДеньги(price - cost) + " с каждой штуки";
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
        <b>{product.lastUnitCost ? показатьДеньги(product.lastUnitCost) : "—"}</b>
      </div>
      <div className="price">
        <div>
          <p>Для оптовика</p>
          <p className="text-sm text-gray">{взятьПрибыль(product.wholesalePrice, product.lastUnitCost)}</p>
        </div>
        <b>{показатьДеньги(product.wholesalePrice)}</b>
      </div>
      <div className="price">
        <div>
          <p>Для магазина</p>
          <p className="text-sm text-gray">{взятьПрибыль(product.retailPrice, product.lastUnitCost)}</p>
        </div>
        <b>{показатьДеньги(product.retailPrice)}</b>
      </div>
    </section>
  );
}
