import Link from "next/link";
import type { Answer, Dashboard } from "../../shared/api/types";
import { showDollars, showQty } from "../../shared/lib/format";

export default async function TopProducts({ answer }: { answer: Promise<Answer<Dashboard>> }) {
  const { data } = await answer;

  if (!data) return null;

  const products = data.topProducts;

  return (
    <section className="panel">
      <div className="panel-top">
        <h2>Топ товаров</h2>
        <Link href="/products" className="link">Все товары</Link>
      </div>

      {products.length === 0 && <p className="text-gray">Продаж не было</p>}

      <div className="top-products">
        {products.map((item) => (
          <Link key={item.product.id} href={"/products/" + item.product.id} className="top-product">
            <span>{item.product.name}</span>
            <span>{showDollars(item.sum)}</span>
            <span className="text-sm text-gray">{showQty(item.quantity)}</span>
            <progress value={item.sum} max={products[0].sum} aria-hidden="true" />
          </Link>
        ))}
      </div>
    </section>
  );
}
