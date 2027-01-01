import Link from "next/link";
import type { Batch } from "../../shared/api/types";
import { показатьДеньги, показатьКоличество } from "../../shared/lib/format";

export default function ReceiptBatches({ batches }: { batches: Batch[] }) {
  return (
    <section className="panel">
      <div className="panel-top">
        <h2>Что приехало</h2>
        <p className="text-sm text-gray">Партий: {batches.length}</p>
      </div>
      <table className="list">
        <thead>
          <tr>
            <th>Товар</th>
            <th className="words">Партия</th>
            <th>Пришло</th>
            <th>Закупка</th>
            <th>Реальная цена</th>
          </tr>
        </thead>
        <tbody>
          {batches.map((batch) => (
            <tr key={batch.id}>
              <td><Link href={"/products/" + batch.product.id} className="product-link">{batch.product.name}</Link></td>
              <td data-label="Партия" className="words">{batch.number}</td>
              <td data-label="Пришло">{показатьКоличество(batch.quantity)}</td>
              <td data-label="Закупка">{показатьДеньги(batch.purchasePrice)}</td>
              <td data-label="Реальная цена" className="real-price">{показатьДеньги(batch.unitCost)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
