import type { Sale } from "../../shared/api/types";
import { показатьДеньги, показатьКоличество } from "../../shared/lib/format";
import Button from "../../shared/ui/Button";

type Props = {
  quantity: number;
  total: number;
  sale: Sale | null;
  isSelling: boolean;
  canSell: boolean;
  onOpen: () => void;
  onSell: () => void;
};

export default function SellBar({ quantity, total, sale, isSelling, canSell, onOpen, onSell }: Props) {
  return (
    <div className="bottom-bar">
      {sale && <p role="status" className="font-semibold text-plus">Продано на {показатьДеньги(sale.total)}</p>}
      {!sale && (
        <button onClick={onOpen} disabled={quantity === 0} className="min-h-11 flex-1 text-left text-sm text-gray">
          {quantity > 0 ? "Чек, " + показатьКоличество(quantity) : "Чек пуст"}
          <b className="block text-lg leading-6 font-semibold text-text">{показатьДеньги(total)}</b>
        </button>
      )}
      <Button onClick={onSell} disabled={!canSell} className="sell-button">{isSelling ? "Продаём..." : "Продать"}</Button>
    </div>
  );
}
