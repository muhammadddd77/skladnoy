import type { Batch } from "../../shared/api/types";
import { showDate, showMoney, showQty } from "../../shared/lib/format";

export default function ProductBatches({ batches }: { batches: Batch[] }) {
  return (
    <section className="panel">
      <div className="panel-top">
        <h2>Партии</h2>
      </div>

      {batches.length === 0 && <p className="text-gray">Партий пока нет. Первая появится после прихода.</p>}

      {batches.length > 0 && (
        <table className="list">
          <thead>
            <tr>
              <th>Партия</th>
              <th>Дата прихода</th>
              <th>Пришло</th>
              <th>Осталось</th>
              <th>Реальная цена</th>
            </tr>
          </thead>
          <tbody>
            {batches.map((batch) => (
              <tr key={batch.id}>
                <td className="font-medium">{batch.number}</td>
                <td data-label="Дата прихода">{showDate(batch.date)}</td>
                <td data-label="Пришло">{showQty(batch.quantity)}</td>
                <td data-label="Осталось">{batch.warehouseQty > 0 ? showQty(batch.warehouseQty) : "Кончилась на складе"}</td>
                <td data-label="Реальная цена">{showMoney(batch.unitCost)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
