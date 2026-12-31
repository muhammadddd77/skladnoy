import type { Sale } from "../../shared/api/types";
import { showMoney, showQty } from "../../shared/lib/format";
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
    <div className="fixed inset-x-0 bottom-0 z-5 flex items-center justify-between gap-4 border-t border-(--line-strong) bg-bg px-4 py-3 tabular-nums lg:hidden">
      {sale && <p role="status" className="font-semibold text-plus">Продано на {showMoney(sale.total)}</p>}
      {!sale && (
        <button onClick={onOpen} disabled={quantity === 0} className="min-h-11 flex-1 text-left text-sm text-gray">
          {quantity > 0 ? "Чек, " + showQty(quantity) : "Чек пуст"}
          <b className="block text-lg leading-6 font-semibold text-text">{showMoney(total)}</b>
        </button>
      )}
      <Button onClick={onSell} disabled={!canSell} className="!h-14 !px-7 !text-base">{isSelling ? "Продаём..." : "Продать"}</Button>
    </div>
  );
}
