import type { ReactNode } from "react";
import { WarehouseIcon } from "@phosphor-icons/react";
import { взятьСегодня, показатьДату, показатьДеньги } from "../../shared/lib/format";
import { взятьПлюс } from "../../shared/lib/numbers";
import Paper from "../../shared/ui/Paper";
import type { LinkItem } from "./schema";

type Props = {
  name?: string;
  end?: string;
  items: LinkItem[];
  children?: ReactNode;
};

export default function PriceSheet({ name, end, items, children }: Props) {
  return (
    <Paper className="flex min-h-120 flex-col px-6 py-7">
      <header className="paper-top">
        <p className="flex items-center gap-2 font-semibold"><WarehouseIcon className="size-5" />Склад и продажи</p>
        <p>{показатьДату(взятьСегодня())}</p>
      </header>

      <h2 className="paper-title mt-6">Прайс</h2>
      <p className="mb-5 wrap-anywhere">{name ? "Для кого: " + name : "Для нового оптовика"}</p>

      {items.length === 0 && <p className="text-gray">Отмеченные товары появятся здесь.</p>}
      <ul className="max-h-72 overflow-y-auto tabular-nums">
        {items.map((item) => (
          <li key={item.productId} className="link-price">
            <span className="wrap-anywhere">{item.name}</span>
            <i aria-hidden="true" />
            <b className="font-semibold whitespace-nowrap">{показатьДеньги(взятьПлюс(item.price))}</b>
          </li>
        ))}
      </ul>

      <p className="mt-auto pt-6 pb-4 text-sm text-gray">{end ? "Цены действуют до " + показатьДату(end) : "Цены действуют без срока"}</p>
      {children}
    </Paper>
  );
}
