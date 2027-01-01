import type { ReturnRequest } from "../../shared/api/types";
import { показатьДату, показатьДеньги, показатьКоличество } from "../../shared/lib/format";
import ReturnButtons from "./ReturnButtons";

export default function NewReturns({ returns }: { returns: ReturnRequest[] }) {
  return (
    <section className="panel mb-5">
      <div className="panel-top"><h2>Ждут решения</h2></div>
      <p className="text-gray">Разрешите, и товар вернётся в остаток магазина. Решение нельзя изменить.</p>

      <ul className="mt-5">
        {returns.map((item) => (
          <li key={item.id} className="return-row">
            <div>
              <h3 className="text-[17px] font-semibold wrap-anywhere">{item.product.name}, {показатьКоличество(item.quantity)}</h3>
              <p className="mt-1 wrap-anywhere">«{item.reason}»</p>
              <p className="mt-1 text-sm text-gray">{item.shop.name}, {item.cashier.name}, {показатьДату(item.createdAt)}</p>
            </div>
            <p className="font-title text-xl font-medium whitespace-nowrap">{показатьДеньги(item.sum)}</p>
            <ReturnButtons item={item} />
          </li>
        ))}
      </ul>
    </section>
  );
}
