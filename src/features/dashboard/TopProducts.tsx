import { Link } from "react-router";
import type { Dashboard } from "../../shared/api/types";
import { showMoney, showQty } from "../../shared/lib/format";

export default function TopProducts({ products }: { products: Dashboard["topProducts"] }) {
  return (
    <section className="panel">
      <div className="panel-top">
        <h2>Топ товаров</h2>
        <Link to="/products" className="link">Все товары</Link>
      </div>

      {products.length === 0 && <p className="text-gray">Продаж не было</p>}

      {products.map((item) => (
        <Link key={item.product.id} to={"/products/" + item.product.id} className="top-product">
          <span>{item.product.name}</span>
          <span>{showMoney(item.sum)}</span>
          <span className="text-sm text-gray">{showQty(item.quantity)}</span>
          <progress value={item.sum} max={products[0].sum} aria-hidden="true" />
        </Link>
      ))}
    </section>
  );
}
