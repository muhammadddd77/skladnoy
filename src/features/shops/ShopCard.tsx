import type { Cashier, Shop } from "../../shared/api/types";
import { показатьДеньги, показатьКоличество } from "../../shared/lib/format";
import ShopButton from "./ShopButton";

type Props = {
  shop: Shop;
  cashiers?: Cashier[];
  photo: string;
};

export default function ShopCard({ shop, cashiers, photo }: Props) {
  const active = cashiers?.filter((cashier) => cashier.shop.id === shop.id && cashier.isActive);
  const names = active?.map((cashier) => cashier.name).join(", ");

  return (
    <section className="panel shop">
      <div className={photo} aria-hidden="true" />
      <div className="shop-top">
        <div>
          <h2>{shop.name}</h2>
          <p>{shop.address || "Адрес не указан"}</p>
        </div>
        <ShopButton shop={shop} className="button-dark">Изменить</ShopButton>
      </div>

      <dl className="shop-numbers">
        <div><dt>Доход за месяц</dt><dd className="total-money">{показатьДеньги(shop.monthIncome)}</dd></div>
        <div><dt>Товара</dt><dd>{показатьКоличество(shop.stockQty)}</dd></div>
        {active && <div className="shop-cashiers"><dt>Кассиры</dt><dd>{names || "Пока нет"}</dd></div>}
      </dl>
    </section>
  );
}
