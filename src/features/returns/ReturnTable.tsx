import type { ReturnRequest } from "../../shared/api/types";
import { showDate, showMoney, showQty } from "../../shared/lib/format";
import Badge from "../../shared/ui/Badge";

export default function ReturnTable({ returns }: { returns: ReturnRequest[] }) {
  return (
    <table className="list">
      <thead>
        <tr>
          <th>Товар</th>
          <th className="words">Магазин</th>
          <th className="words">Дата</th>
          <th>Кол-во</th>
          <th>Сумма</th>
          <th>Решение</th>
        </tr>
      </thead>
      <tbody>
        {returns.map((item) => (
          <tr key={item.id}>
            <td className="left max-md:!col-span-1">
              <p className="font-medium">{item.product.name}</p>
              <p className="text-sm text-gray">{item.reason}</p>
            </td>
            <td className="words max-md:order-2">
              <p>{item.shop.name}</p>
              <p className="text-sm text-gray">{item.cashier.name}</p>
            </td>
            <td className="words max-md:order-4 max-md:text-sm max-md:text-gray">{showDate(item.createdAt)}</td>
            <td className="max-md:order-5 max-md:!text-right max-md:text-sm max-md:text-gray">{showQty(item.quantity)}</td>
            <td className="font-medium max-md:order-1 max-md:!text-right">{showMoney(item.sum)}</td>
            <td className="max-md:order-3 max-md:!text-right">{item.status === "APPROVED" ? <Badge color="green">Разрешён</Badge> : <Badge color="red">Отказано</Badge>}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
