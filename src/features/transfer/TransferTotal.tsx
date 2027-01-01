import Link from "next/link";
import { показатьДеньги, показатьКоличество } from "../../shared/lib/format";
import { noConnection } from "../../shared/lib/noConnection";
import Button from "../../shared/ui/Button";
import CancelButton from "../../shared/ui/CancelButton";
import { посчитатьПередачу } from "./countTransfer";
import type { TransferItem } from "./schema";

type Props = {
  items: TransferItem[];
  shopName?: string;
  errorText?: string;
  isSending: boolean;
  disabled: boolean;
  onSave: () => void;
};

export default function TransferTotal({ items, shopName, errorText, isSending, disabled, onSave }: Props) {
  const { quantity, total } = посчитатьПередачу(items);

  return (
    <aside className="panel total">
      <h2>Накладная</h2>
      <p className="total-money">{показатьДеньги(total)}</p>
      <p className="text-sm text-gray">По цене для магазина</p>

      <dl className="facts">
        <div><dt>Кому</dt><dd>{shopName || "—"}</dd></div>
        <div><dt>Позиций</dt><dd>{items.length}</dd></div>
        <div><dt>Всего</dt><dd>{показатьКоличество(quantity)}</dd></div>
      </dl>

      {errorText && <p role="alert" className="mb-3 text-sm text-error">{errorText}</p>}
      {errorText === noConnection && <p className="mb-3 text-sm">Возможно, товар уже списан. Сначала проверьте <Link href="/shipments" target="_blank" className="text-sand underline">список накладных</Link>.</p>}
      <Button onClick={onSave} disabled={disabled}>{isSending ? "Списываем..." : "Списать и создать накладную"}</Button>
      <CancelButton ask={items.length > 0} />
    </aside>
  );
}
