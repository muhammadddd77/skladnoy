import type { ReactNode } from "react";
import { WarehouseIcon } from "@phosphor-icons/react";
import { показатьДеньги, показатьКоличество } from "../../shared/lib/format";
import Paper from "../../shared/ui/Paper";

type Props = {
  title: string;
  lines: { id: string; name: string; quantity: number; sum: number }[];
  quantity: number;
  total: number;
  children: ReactNode;
};

export default function OrderSheet({ title, lines, quantity, total, children }: Props) {
  return (
    <Paper className="px-6 py-7">
      <p className="flex items-center gap-2 border-b-2 pb-4 text-sm font-semibold"><WarehouseIcon className="size-5" />Склад и продажи</p>
      <h2 className="paper-title mt-5 mb-3">{title}</h2>

      {lines.length === 0 && <p className="text-gray">Нажмите «+» у товара, он появится здесь.</p>}
      <ul className="max-h-80 overflow-y-auto tabular-nums">
        {lines.map((line) => (
          <li key={line.id} className="order-line">
            <p className="font-medium wrap-anywhere">{line.name}</p>
            <p className="flex justify-between gap-3"><span className="text-gray">{показатьКоличество(line.quantity)}</span><b className="font-semibold">{показатьДеньги(line.sum)}</b></p>
          </li>
        ))}
      </ul>

      <div className="my-4 flex items-end justify-between gap-3 border-t-2 pt-4 tabular-nums">
        <p>Итого<span className="block text-sm text-gray">{показатьКоличество(quantity)}</span></p>
        <p className="font-title text-2xl leading-8 font-medium whitespace-nowrap">{показатьДеньги(total)}</p>
      </div>
      {children}
    </Paper>
  );
}
