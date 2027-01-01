import type { ReturnRequest } from "../../shared/api/types";
import { показатьДату, показатьДеньги, показатьКоличество } from "../../shared/lib/format";
import ReturnBadge from "./ReturnBadge";

export default function MyRequests({ returns }: { returns: ReturnRequest[] }) {
  return (
    <ul className="tabular-nums">
      {returns.map((item) => (
        <li key={item.id} className="border-t border-(--line) py-3">
          <div className="flex items-start justify-between gap-3">
            <p className="font-medium wrap-anywhere">{item.product.name}, {показатьКоличество(item.quantity)}</p>
            <ReturnBadge status={item.status} />
          </div>
          <p className="wrap-anywhere">«{item.reason}»</p>
          <p className="text-sm text-gray">{показатьДату(item.createdAt)}, {показатьДеньги(item.sum)}</p>
        </li>
      ))}
    </ul>
  );
}
