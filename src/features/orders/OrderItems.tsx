import Link from "next/link";
import type { OrderDetails } from "../../shared/api/types";
import { показатьДеньги, показатьКоличество } from "../../shared/lib/format";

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
            <td className="left">
              <Link href={"/products/" + item.product.id} className="product-link">{item.product.name}</Link>
              {isNew && item.quantity > item.warehouseQty && <p className="text-sm text-error">Есть только {показатьКоличество(item.warehouseQty)}</p>}
            </td>
            <td className="phone-2">{показатьКоличество(item.quantity)}<span className="phone-only"> по {показатьДеньги(item.price)}</span></td>
            {isNew && <td className="phone-hide">{показатьКоличество(item.warehouseQty)}</td>}
            <td className="phone-hide">{показатьДеньги(item.price)}</td>
            <td className="font-medium phone-1">{показатьДеньги(item.sum)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
