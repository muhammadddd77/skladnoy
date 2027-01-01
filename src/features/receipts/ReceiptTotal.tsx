import Link from "next/link";
import { показатьДеньги, показатьПроцент } from "../../shared/lib/format";
import { noConnection } from "../../shared/lib/noConnection";
import Button from "../../shared/ui/Button";
import CancelButton from "../../shared/ui/CancelButton";
import { посчитатьПриход } from "./countReceipt";
import type { ReceiptExpense, ReceiptItem } from "./schema";

type Props = {
  items: ReceiptItem[];
  expenses: ReceiptExpense[];
  errorText?: string;
  isSending: boolean;
  disabled: boolean;
  onSave: () => void;
};

export default function ReceiptTotal({ items, expenses, errorText, isSending, disabled, onSave }: Props) {
  const { purchase, expense, share, total } = посчитатьПриход(items, expenses);

  let buttonText = "Зафиксировать приход";

  if (errorText) buttonText = "Повторить";
  if (isSending) buttonText = "Сохраняем...";

  return (
    <aside className="panel total">
      <h2>Дорога добавила к цене</h2>
      <p className="total-money">{показатьПроцент(share)}</p>

      <dl className="facts">
        <div><dt>Позиций</dt><dd>{items.length}</dd></div>
        <div><dt>Закупка</dt><dd>{показатьДеньги(purchase)}</dd></div>
        <div><dt>Расходы</dt><dd>{показатьДеньги(expense)}</dd></div>
        <div><dt>Себестоимость</dt><dd>{показатьДеньги(total)}</dd></div>
      </dl>

      {errorText && <p role="alert" className="mb-3 text-sm text-error">{errorText}</p>}
      {errorText === noConnection && <p className="mb-3 text-sm">Возможно, приход уже записан. Сначала проверьте <Link href="/receipts" target="_blank" className="text-sand underline">список приходов</Link>.</p>}
      <Button onClick={onSave} disabled={disabled}>{buttonText}</Button>
      <CancelButton ask={items.length > 0} />
    </aside>
  );
}
