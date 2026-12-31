import type { Payment, Shipment } from "../../shared/api/types";

export function getHistory(shipments: Shipment[], payments: Payment[], debt: number) {
  const rows = [
    ...shipments.map((item) => ({ id: item.id, date: item.createdAt, number: item.number, sum: item.total, debt: 0 })),
    ...payments.map((item) => ({ id: item.id, date: item.createdAt, number: "", sum: -item.amount, debt: 0 })),
  ];

  rows.sort((a, b) => b.date.localeCompare(a.date));

  let debtAfter = debt;

  for (const row of rows) {
    row.debt = debtAfter;
    debtAfter = debtAfter - row.sum;
  }

  return rows;
}
