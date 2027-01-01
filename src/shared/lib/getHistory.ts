import type { Payment, Shipment } from "../api/types";

export type HistoryItem = { id: string; date: string; number: string; sum: number; debt: number };

export function взятьИсторию(shipments: Shipment[], payments: Payment[], debt: number) {
  const rows: HistoryItem[] = [];

  for (const item of shipments) {
    rows.push({ id: item.id, date: item.createdAt, number: item.number, sum: item.total, debt: 0 });
  }

  for (const item of payments) {
    rows.push({ id: item.id, date: item.createdAt, number: "", sum: -item.amount, debt: 0 });
  }

  rows.sort((a, b) => b.date.localeCompare(a.date));

  let debtAfter = debt;

  for (const row of rows) {
    row.debt = debtAfter;
    debtAfter = debtAfter - row.sum;
  }

  return rows;
}
