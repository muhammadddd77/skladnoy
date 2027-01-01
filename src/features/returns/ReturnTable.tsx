import type { ReturnRequest } from "../../shared/api/types";
import { показатьДату, показатьДеньги, показатьКоличество } from "../../shared/lib/format";
import ReturnBadge from "./ReturnBadge";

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
            <td className="left">
              <p className="font-medium">{item.product.name}</p>
              <p className="text-sm text-gray">{item.reason}</p>
            </td>
            <td className="words phone-2">
              <p>{item.shop.name}</p>
              <p className="text-sm text-gray">{item.cashier.name}</p>
            </td>
            <td className="words phone-4 phone-small">{показатьДату(item.createdAt)}</td>
            <td className="phone-5 phone-small">{показатьКоличество(item.quantity)}</td>
            <td className="font-medium phone-1">{показатьДеньги(item.sum)}</td>
            <td className="phone-3"><ReturnBadge status={item.status} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
