import type { Sale } from "../../shared/api/types";
import { showMoney, showQty, showTime } from "../../shared/lib/format";
import AskButton from "./AskButton";

export default function SoldItems({ sales }: { sales: Sale[] }) {
  const items = sales.flatMap((sale) => sale.items.map((item) => ({ ...item, time: sale.createdAt })));

  return (
    <ul className="tabular-nums">
      {items.map((item) => (
        <li key={item.id} className="flex items-center gap-4 border-t border-(--line) py-3 max-md:gap-3">
          <time dateTime={item.time} className="w-11 shrink-0 text-gray">{showTime(item.time)}</time>
          <div className="min-w-0 flex-1">
            <p className="font-medium wrap-anywhere">{item.product.name}</p>
            <p className="text-sm text-gray">{showQty(item.quantity)}, {showMoney(item.sum)}</p>
          </div>
          {item.returnableQty > 0 && <AskButton item={item} />}
          {item.returnableQty === 0 && <p className="text-sm text-gray">Вернуть нельзя</p>}
        </li>
      ))}
    </ul>
  );
}
