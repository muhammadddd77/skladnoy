import Link from "next/link";
import type { Order } from "../../shared/api/types";
import { показатьДатуИВремя, показатьДеньги } from "../../shared/lib/format";
import OrderBadge from "./OrderBadge";

export default function OrderTable({ orders }: { orders: Order[] }) {
  return (
    <table className="list">
      <thead>
        <tr>
          <th>Заказ</th>
          <th className="words">Оптовик</th>
          <th className="words">Дата</th>
          <th>Сумма</th>
          <th>Статус</th>
        </tr>
      </thead>
      <tbody>
        {orders.map((order) => (
          <tr key={order.id}>
            <td className="left"><Link href={"/orders/" + order.id} className="product-link">{order.number}</Link></td>
            <td className="words phone-2">{order.wholesaler.name}</td>
            <td className="words phone-4 phone-small">{показатьДатуИВремя(order.createdAt)}</td>
            <td className="font-medium phone-1">{показатьДеньги(order.total)}</td>
            <td className="phone-3"><OrderBadge status={order.status} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
