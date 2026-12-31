import Link from "next/link";
import type { Batch } from "../../shared/api/types";
import { showDate, showMoney, showQty } from "../../shared/lib/format";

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
            <td className="left max-md:!col-span-1"><Link href={"/products/" + batch.product.id} className="product-link">{batch.product.name}</Link></td>
            <td className="words max-md:order-2">{batch.number}</td>
            <td className="words max-md:order-4 max-md:text-sm max-md:text-gray">{showDate(batch.date)}</td>
            <td className="max-md:order-5 max-md:!text-right max-md:text-sm max-md:text-gray"><span className="md:hidden">Пришло </span>{showQty(batch.quantity)}</td>
            <td className="max-md:order-1 max-md:!text-right">
              {batch.warehouseQty === 0 && <span className="text-gray">Кончилась</span>}
              {batch.warehouseQty > 0 && <span className="font-medium">{showQty(batch.warehouseQty)}</span>}
              {batch.warehouseQty > 0 && (
                <span aria-hidden="true" className="mt-1.5 block h-1 ml-auto w-28 rounded-full bg-off">
                  <span className="block h-1 rounded-full bg-shops" style={{ width: (batch.warehouseQty / batch.quantity) * 100 + "%" }} />
                </span>
              )}
            </td>
            <td className="font-medium max-md:order-3 max-md:!text-right"><span className="font-normal text-gray md:hidden">Цена </span>{showMoney(batch.unitCost)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
