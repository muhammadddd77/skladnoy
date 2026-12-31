import type { ReturnRequest } from "../../shared/api/types";
import { showDate, showMoney, showQty } from "../../shared/lib/format";
import ReturnButtons from "./ReturnButtons";

export default function NewReturns({ returns }: { returns: ReturnRequest[] }) {
  return (
    <section className="panel mb-5">
      <div className="panel-top"><h2>Ждут решения</h2></div>
      <p className="text-gray">Разрешите, и товар вернётся в остаток магазина. Решение нельзя изменить.</p>

      <ul className="mt-5">
        {returns.map((item) => (
          <li key={item.id} className="grid gap-4 border-t border-(--line) py-5 last:pb-0 md:grid-cols-[1fr_auto_240px] md:items-center md:gap-8">
            <div>
              <h3 className="text-[17px] font-semibold wrap-anywhere">{item.product.name}, {showQty(item.quantity)}</h3>
              <p className="mt-1 wrap-anywhere">«{item.reason}»</p>
              <p className="mt-1 text-sm text-gray">{item.shop.name}, {item.cashier.name}, {showDate(item.createdAt)}</p>
            </div>
            <p className="font-title text-xl font-medium whitespace-nowrap">{showMoney(item.sum)}</p>
            <ReturnButtons item={item} />
          </li>
        ))}
      </ul>
    </section>
  );
}
