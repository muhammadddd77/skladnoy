import type { Sale } from "../../shared/api/types";
import { показатьДеньги, показатьКоличество, показатьВремя } from "../../shared/lib/format";
import AskButton from "./AskButton";

export default function SoldItems({ sales }: { sales: Sale[] }) {
  return (
    <ul className="tabular-nums">
      {sales.map((sale) => sale.items.map((item) => (
        <li key={item.id} className="flex items-center gap-4 border-t border-(--line) py-3 max-md:gap-3">
          <time dateTime={sale.createdAt} className="w-11 shrink-0 text-gray">{показатьВремя(sale.createdAt)}</time>
          <div className="min-w-0 flex-1">
            <p className="font-medium wrap-anywhere">{item.product.name}</p>
            <p className="text-sm text-gray">{показатьКоличество(item.quantity)}, {показатьДеньги(item.sum)}</p>
          </div>
          {item.returnableQty > 0 && <AskButton item={item} />}
          {item.returnableQty === 0 && <p className="text-sm text-gray">Вернуть нельзя</p>}
        </li>
      )))}
    </ul>
  );
}
