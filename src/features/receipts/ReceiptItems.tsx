import { XIcon } from "@phosphor-icons/react";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { показатьДеньги, показатьКоличество } from "../../shared/lib/format";
import { взятьПлюс } from "../../shared/lib/numbers";
import Cell from "../../shared/ui/Cell";
import type { ReceiptForm, ReceiptItem } from "./schema";

type Props = {
  items: ReceiptItem[];
  share: number;
  register: UseFormRegister<ReceiptForm>;
  errors: FieldErrors<ReceiptForm>;
  onRemove: (index: number) => void;
};

export default function ReceiptItems({ items, share, register, errors, onRemove }: Props) {
  return (
    <table className="list edit-list">
      <thead>
        <tr>
          <th>Товар</th>
          <th>Кол-во</th>
          <th>Закупка, $</th>
          <th>Сумма</th>
          <th>Расход на 1 шт</th>
          <th>Реальная цена</th>
          <th><span className="sr-only">Убрать</span></th>
        </tr>
      </thead>
      <tbody>
        {items.map((item, index) => {
          const error = errors.items?.[index];
          const quantity = взятьПлюс(item.quantity);
          const price = взятьПлюс(item.purchasePrice);
          const road = price * share;

          return (
            <tr key={item.productId}>
              <td>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-gray">{показатьКоличество(item.warehouseQty)} → {показатьКоличество(item.warehouseQty + quantity)}</p>
              </td>
              <td data-label="Кол-во"><Cell error={error?.quantity?.message} autoFocus inputMode="numeric" placeholder="0" aria-label={"Количество: " + item.name} {...register(`items.${index}.quantity`)} /></td>
              <td data-label="Закупка, $"><Cell error={error?.purchasePrice?.message} inputMode="decimal" placeholder="0,00" aria-label={"Цена закупки: " + item.name} {...register(`items.${index}.purchasePrice`)} /></td>
              <td data-label="Сумма" className="wide">{показатьДеньги(quantity * price)}</td>
              <td data-label="Расход на 1 шт" className="text-gray">{показатьДеньги(road)}</td>
              <td data-label="Реальная цена" className="real-price">{показатьДеньги(price + road)}</td>
              <td className="remove"><button type="button" onClick={() => onRemove(index)} aria-label={"Убрать " + item.name} className="icon-button"><XIcon /></button></td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
