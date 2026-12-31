import Link from "next/link";
import type { Order } from "../../shared/api/types";
import { showDateTime, showMoney } from "../../shared/lib/format";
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
            <td className="left max-md:!col-span-1"><Link href={"/orders/" + order.id} className="product-link">{order.number}</Link></td>
            <td className="words max-md:order-2">{order.wholesaler.name}</td>
            <td className="words max-md:order-4 max-md:text-sm max-md:text-gray">{showDateTime(order.createdAt)}</td>
            <td className="font-medium max-md:order-1 max-md:!text-right">{showMoney(order.total)}</td>
            <td className="max-md:order-3 max-md:!text-right"><OrderBadge status={order.status} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
