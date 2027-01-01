import { MinusIcon, PlusIcon, XIcon } from "@phosphor-icons/react";
import type { Sale } from "../../shared/api/types";
import { показатьДеньги, показатьКоличество } from "../../shared/lib/format";
import Button from "../../shared/ui/Button";
import Paper from "../../shared/ui/Paper";
import type { CartLine } from "./countCart";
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

export default function Cart({ lines, quantity, total, sale, error, isSelling, canSell, onChange, onClear, onClose, onSell }: Props) {
  return (
    <Paper className="px-6 py-6 max-md:px-4">
      <div className="cart-top">
        <h2>{lines.length > 0 ? "Чек, " + показатьКоличество(quantity) : "Чек"}</h2>
        <div className="flex items-center">
          {lines.length > 0 && <button onClick={onClear} disabled={isSelling} className="h-11 px-2 text-sm font-medium text-sand">Очистить</button>}
          <button onClick={onClose} aria-label="Закрыть чек" className="cart-button cart-close"><XIcon /></button>
        </div>
      </div>

      {sale && <SoldCheck key={sale.id} sale={sale} />}
      {!sale && lines.length === 0 && <p className="text-gray">Нажмите на товар или отсканируйте QR, он появится здесь.</p>}

      <ul className="cart-list">
        {lines.map((line) => (
          <li key={line.id} className="border-b border-(--line) py-2.5">
            <p className="flex justify-between gap-3 font-medium"><span className="wrap-anywhere">{line.name}</span><b className="font-semibold whitespace-nowrap">{показатьДеньги(line.price * line.count)}</b></p>
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-gray">{показатьДеньги(line.price)} за штуку</span>
              <div className="flex items-center">
                <button onClick={() => onChange(line.id, line.count - 1)} disabled={isSelling} aria-label={"Меньше: " + line.name} className="cart-button"><MinusIcon weight="bold" /></button>
                <b className="min-w-7 text-center font-semibold">{line.count}</b>
                <button onClick={() => onChange(line.id, line.count + 1)} disabled={isSelling || line.count >= line.quantity} aria-label={"Больше: " + line.name} className="cart-button"><PlusIcon weight="bold" /></button>
              </div>
            </div>
            {line.count > line.quantity && <p role="alert" className="text-sm text-error">Не хватает: в магазине {показатьКоличество(line.quantity)}</p>}
          </li>
        ))}
      </ul>

      {!sale && (
        <div className="mt-4 mb-4 flex items-end justify-between gap-3 tabular-nums">
          <p>К оплате</p>
          <p className="font-title text-2xl leading-8 font-medium whitespace-nowrap">{показатьДеньги(total)}</p>
        </div>
      )}
      <p role="alert" className="text-sm text-error not-empty:mb-3">{error}</p>
      <Button onClick={onSell} disabled={!canSell} className="sell-button w-full">{isSelling ? "Продаём..." : "Продать"}</Button>
    </Paper>
  );
}
