import { MinusIcon, PlusIcon, XIcon } from "@phosphor-icons/react";
import type { Sale } from "../../shared/api/types";
import { showMoney, showQty } from "../../shared/lib/format";
import Button from "../../shared/ui/Button";
import Paper from "../../shared/ui/Paper";
import type { CartLine } from "./getLines";
import SoldCheck from "./SoldCheck";

type Props = {
  lines: CartLine[];
  quantity: number;
  total: number;
  sale: Sale | null;
  error: string;
  isSelling: boolean;
  canSell: boolean;
  onChange: (id: string, count: number) => void;
  onClear: () => void;
  onClose: () => void;
  onSell: () => void;
};

const button = "grid size-11 place-items-center rounded-lg transition hover:bg-(--line) active:scale-90 disabled:opacity-40";

export default function Cart({ lines, quantity, total, sale, error, isSelling, canSell, onChange, onClear, onClose, onSell }: Props) {
  return (
    <Paper className="px-6 py-6 max-md:px-4">
      <div className="mb-3 flex min-h-11 items-center justify-between gap-3 border-b-2 pb-2">
        <h2 className="font-title text-lg font-medium">{lines.length > 0 ? "Чек, " + showQty(quantity) : "Чек"}</h2>
        <div className="flex items-center">
          {lines.length > 0 && <button onClick={onClear} disabled={isSelling} className="h-11 px-2 text-sm font-medium text-sand">Очистить</button>}
          <button onClick={onClose} aria-label="Закрыть чек" className={button + " lg:hidden"}><XIcon /></button>
        </div>
      </div>

      {sale && <SoldCheck key={sale.id} sale={sale} />}
      {!sale && lines.length === 0 && <p className="text-gray">Нажмите на товар или отсканируйте QR, он появится здесь.</p>}

      <ul className="tabular-nums lg:max-h-[45svh] lg:overflow-y-auto">
        {lines.map((line) => (
          <li key={line.id} className="border-b border-(--line) py-2.5">
            <p className="flex justify-between gap-3 font-medium"><span className="wrap-anywhere">{line.name}</span><b className="font-semibold whitespace-nowrap">{showMoney(line.price * line.count)}</b></p>
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-gray">{showMoney(line.price)} за штуку</span>
              <div className="flex items-center">
                <button onClick={() => onChange(line.id, line.count - 1)} disabled={isSelling} aria-label={"Меньше: " + line.name} className={button}><MinusIcon weight="bold" /></button>
                <b className="min-w-7 text-center font-semibold">{line.count}</b>
                <button onClick={() => onChange(line.id, line.count + 1)} disabled={isSelling || line.count >= line.quantity} aria-label={"Больше: " + line.name} className={button}><PlusIcon weight="bold" /></button>
              </div>
            </div>
            {line.count > line.quantity && <p role="alert" className="text-sm text-error">Не хватает: в магазине {showQty(line.quantity)}</p>}
          </li>
        ))}
      </ul>

      {!sale && (
        <div className="mt-4 mb-4 flex items-end justify-between gap-3 tabular-nums">
          <p>К оплате</p>
          <p className="font-title text-2xl leading-8 font-medium whitespace-nowrap">{showMoney(total)}</p>
        </div>
      )}
      <p role="alert" className="text-sm text-error not-empty:mb-3">{error}</p>
      <Button onClick={onSell} disabled={!canSell} className="!h-14 w-full !text-base">{isSelling ? "Продаём..." : "Продать"}</Button>
    </Paper>
  );
}
