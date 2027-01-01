import Link from "next/link";
import { показатьДоллары, показатьКоличество } from "../../shared/lib/format";
import { взятьГлавную } from "./actions";

export default async function TopProducts({ month }: { month: string }) {
  const { data } = await взятьГлавную(month);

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
            <span>{показатьДоллары(item.sum)}</span>
            <span className="text-sm text-gray">{показатьКоличество(item.quantity)}</span>
            <progress value={item.sum} max={products[0].sum} aria-hidden="true" />
          </Link>
        ))}
      </div>
    </section>
  );
}
