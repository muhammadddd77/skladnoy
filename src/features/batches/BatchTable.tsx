import Link from "next/link";
import type { Batch } from "../../shared/api/types";
import { показатьДату, показатьДеньги, показатьКоличество } from "../../shared/lib/format";

export default function BatchTable({ batches }: { batches: Batch[] }) {
  return (
    <table className="list">
      <thead>
        <tr>
          <th>Товар</th>
          <th className="words">Партия</th>
          <th className="words">Дата прихода</th>
          <th>Пришло</th>
          <th>Осталось на складе</th>
          <th>Реальная цена</th>
        </tr>
      </thead>
      <tbody>
        {batches.map((batch) => (
          <tr key={batch.id}>
            <td className="left"><Link href={"/products/" + batch.product.id} className="product-link">{batch.product.name}</Link></td>
            <td className="words phone-2">{batch.number}</td>
            <td className="words phone-4 phone-small">{показатьДату(batch.date)}</td>
            <td className="phone-5 phone-small"><span className="phone-only">Пришло </span>{показатьКоличество(batch.quantity)}</td>
            <td className="phone-1">
              {batch.warehouseQty === 0 && <span className="text-gray">Кончилась</span>}
              {batch.warehouseQty > 0 && <span className="font-medium">{показатьКоличество(batch.warehouseQty)}</span>}
              {batch.warehouseQty > 0 && (
                <span aria-hidden="true" className="batch-left">
                  <span style={{ width: (batch.warehouseQty / batch.quantity) * 100 + "%" }} />
                </span>
              )}
            </td>
            <td className="font-medium phone-3"><span className="font-normal text-gray phone-only">Цена </span>{показатьДеньги(batch.unitCost)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
