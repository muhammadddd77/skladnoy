"use client";

import { useState } from "react";
import type { Batch } from "../../shared/api/types";
import { показатьДату, показатьДеньги, показатьКоличество } from "../../shared/lib/format";

export default function ProductBatches({ batches }: { batches: Batch[] }) {
  const [showAll, setShowAll] = useState(false);
  const live = batches.filter((batch) => batch.warehouseQty > 0);
  const finished = batches.length - live.length;
  const list = showAll ? batches : live;

  return (
    <section className="panel">
      <div className="panel-top">
        <h2>Партии</h2>
      </div>

      {batches.length === 0 && <p className="text-gray">Партий пока нет. Первая появится после прихода.</p>}

      {batches.length > 0 && list.length === 0 && <p className="text-gray">На складе этого товара нет.</p>}

      {list.length > 0 && (
        <table className="list">
          <thead>
            <tr>
              <th>Партия</th>
              <th className="words">Дата прихода</th>
              <th>Пришло</th>
              <th>Осталось</th>
              <th>Реальная цена</th>
            </tr>
          </thead>
          <tbody>
            {list.map((batch) => (
              <tr key={batch.id}>
                <td className="font-medium">{batch.number}</td>
                <td data-label="Дата прихода" className="words">{показатьДату(batch.date)}</td>
                <td data-label="Пришло">{показатьКоличество(batch.quantity)}</td>
                <td data-label="Осталось">{batch.warehouseQty > 0 ? показатьКоличество(batch.warehouseQty) : "Кончилась на складе"}</td>
                <td data-label="Реальная цена">{показатьДеньги(batch.unitCost)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {finished > 0 && <button onClick={() => setShowAll(!showAll)} className="button-dark mt-4">{showAll ? "Скрыть закончившиеся" : "Показать закончившиеся: " + finished}</button>}
    </section>
  );
}
