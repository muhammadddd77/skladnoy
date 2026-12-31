import type { ReactNode } from "react";
import { WarehouseIcon } from "@phosphor-icons/react";
import { getToday, showDate, showMoney } from "../../shared/lib/format";
import { getPlus } from "../../shared/lib/numbers";
import Paper from "../../shared/ui/Paper";
import type { LinkData } from "./schema";

type Props = {
  name?: string;
  end?: string;
  items: LinkData["items"];
  children?: ReactNode;
};

export default function PriceSheet({ name, end, items, children }: Props) {
  return (
    <Paper className="flex min-h-120 flex-col px-6 py-7">
      <header className="flex items-center justify-between gap-4 border-b-2 pb-4 text-sm">
        <p className="flex items-center gap-2 font-semibold"><WarehouseIcon className="size-5" />Склад и продажи</p>
        <p>{showDate(getToday())}</p>
      </header>

      <h2 className="mt-6 font-title text-[22px] leading-8 font-medium">Прайс</h2>
      <p className="mb-5 wrap-anywhere">{name ? "Для кого: " + name : "Для нового оптовика"}</p>

      {items.length === 0 && <p className="text-gray">Отмеченные товары появятся здесь.</p>}
      <ul className="max-h-72 overflow-y-auto tabular-nums">
        {items.map((item) => (
          <li key={item.productId} className="flex items-baseline gap-2 py-1.5 transition duration-500 ease-out motion-safe:starting:-translate-x-4 motion-safe:starting:opacity-0">
            <span className="wrap-anywhere">{item.name}</span>
            <span aria-hidden="true" className="min-w-6 flex-1 border-b border-dotted border-gray" />
            <b className="font-semibold whitespace-nowrap">{showMoney(getPlus(item.price))}</b>
          </li>
        ))}
      </ul>

      <p className="mt-auto pt-6 pb-4 text-sm text-gray">{end ? "Цены действуют до " + showDate(end) : "Цены действуют без срока"}</p>
      {children}
    </Paper>
  );
}
