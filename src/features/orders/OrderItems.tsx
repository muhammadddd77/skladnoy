import Link from "next/link";
import type { OrderDetails } from "../../shared/api/types";
import { showMoney, showQty } from "../../shared/lib/format";

export default function OrderItems({ order }: { order: OrderDetails }) {
  const isNew = order.status === "NEW";

  return (
    <table className="list mt-5">
      <thead>
        <tr>
          <th>Товар</th>
          <th>Заказано</th>
          {isNew && <th>На складе</th>}
          <th>Цена</th>
          <th>Сумма</th>
        </tr>
      </thead>
      <tbody>
        {order.items.map((item) => (
          <tr key={item.product.id}>
            <td className="left max-md:!col-span-1">
              <Link href={"/products/" + item.product.id} className="product-link">{item.product.name}</Link>
              {isNew && item.quantity > item.warehouseQty && <p className="text-sm text-error">Есть только {showQty(item.warehouseQty)}</p>}
            </td>
            <td className="max-md:order-2">{showQty(item.quantity)}<span className="md:hidden"> по {showMoney(item.price)}</span></td>
            {isNew && <td className="max-md:hidden">{showQty(item.warehouseQty)}</td>}
            <td className="max-md:hidden">{showMoney(item.price)}</td>
            <td className="font-medium max-md:order-1 max-md:!text-right">{showMoney(item.sum)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
