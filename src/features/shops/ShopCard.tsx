import { StorefrontIcon } from "@phosphor-icons/react/ssr";
import type { Cashier, Shop } from "../../shared/api/types";
import { showMoney, showQty } from "../../shared/lib/format";
import ShopButton from "./ShopButton";

type Props = {
  shop: Shop;
  cashiers?: Cashier[];
};

export default function ShopCard({ shop, cashiers }: Props) {
  const active = cashiers?.filter((cashier) => cashier.shop.id === shop.id && cashier.isActive);
  const names = active?.map((cashier) => cashier.name).join(", ");

  return (
    <section className="panel">
      <div className="shop-top">
        <span className="product-letter" aria-hidden="true"><StorefrontIcon /></span>
        <div>
          <h2>{shop.name}</h2>
          <p className="text-sm text-gray">{shop.address || "Адрес не указан"}</p>
        </div>
        <ShopButton shop={shop} className="button-dark">Изменить</ShopButton>
      </div>

      <dl className="shop-numbers">
        <div><dt>Доход за месяц</dt><dd className="total-money">{showMoney(shop.monthIncome)}</dd></div>
        <div><dt>Товара</dt><dd>{showQty(shop.stockQty)}</dd></div>
        {active && <div className="shop-cashiers"><dt>Кассиры</dt><dd>{names || "Пока нет"}</dd></div>}
      </dl>
    </section>
  );
}
