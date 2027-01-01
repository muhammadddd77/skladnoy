import { XIcon } from "@phosphor-icons/react";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { показатьДеньги, показатьКоличество } from "../../shared/lib/format";
import { взятьПлюс } from "../../shared/lib/numbers";
import Cell from "../../shared/ui/Cell";
import type { TransferForm, TransferItem } from "./schema";

type Props = {
  items: TransferItem[];
  register: UseFormRegister<TransferForm>;
  errors: FieldErrors<TransferForm>;
  onTakeAll: (index: number) => void;
  onRemove: (index: number) => void;
};

export default function TransferItems({ items, register, errors, onTakeAll, onRemove }: Props) {
  return (
    <table className="list edit-list">
      <thead>
        <tr>
          <th>Товар</th>
          <th>На складе</th>
          <th>Кол-во</th>
          <th>Цена</th>
          <th>Сумма</th>
          <th><span className="sr-only">Убрать</span></th>
        </tr>
      </thead>
      <tbody>
        {items.map((item, index) => {
          const { productId, name, price, warehouseQty } = item;
          const quantity = взятьПлюс(item.quantity);
          let error = errors.items?.[index]?.quantity?.message;

          if (warehouseQty === 0) error = "Нет на складе";

          return (
            <tr key={productId}>
              <td className="font-medium">{name}</td>
              <td data-label="На складе">{показатьКоличество(warehouseQty)}</td>
              <td data-label="Кол-во">
                <Cell error={error} autoFocus inputMode="numeric" placeholder="0" aria-label={"Количество: " + name} {...register(`items.${index}.quantity`)} />
                {warehouseQty > 0 && quantity > warehouseQty && <button type="button" onClick={() => onTakeAll(index)} className="link">Поставить {warehouseQty}</button>}
              </td>
              <td data-label="Цена">{показатьДеньги(price)}</td>
              <td data-label="Сумма" className="font-medium">{показатьДеньги(quantity * price)}</td>
              <td className="remove"><button type="button" onClick={() => onRemove(index)} aria-label={"Убрать " + name} className="icon-button"><XIcon /></button></td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
