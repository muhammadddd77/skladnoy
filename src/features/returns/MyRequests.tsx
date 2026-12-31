import type { ReturnRequest } from "../../shared/api/types";
import { showDate, showMoney, showQty } from "../../shared/lib/format";
import Badge from "../../shared/ui/Badge";

function ReturnStatus({ status }: { status: ReturnRequest["status"] }) {
  if (status === "APPROVED") return <Badge color="green">Разрешён</Badge>;
  if (status === "REJECTED") return <Badge color="red">Отказано</Badge>;
  return <Badge color="sand">Ждёт</Badge>;
}

export default function MyRequests({ returns }: { returns: ReturnRequest[] }) {
  return (
    <ul className="tabular-nums">
      {returns.map((item) => (
        <li key={item.id} className="border-t border-(--line) py-3">
          <div className="flex items-start justify-between gap-3">
            <p className="font-medium wrap-anywhere">{item.product.name}, {showQty(item.quantity)}</p>
            <ReturnStatus status={item.status} />
          </div>
          <p className="wrap-anywhere">«{item.reason}»</p>
          <p className="text-sm text-gray">{showDate(item.createdAt)}, {showMoney(item.sum)}</p>
        </li>
      ))}
    </ul>
  );
}
