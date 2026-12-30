import { PlusIcon, XIcon } from "@phosphor-icons/react";
import { useFieldArray } from "react-hook-form";
import type { Control, FieldErrors, UseFormRegister } from "react-hook-form";
import Cell from "../../shared/ui/Cell";
import type { ReceiptData, ReceiptForm } from "./schema";

type Props = {
  control: Control<ReceiptForm, unknown, ReceiptData>;
  register: UseFormRegister<ReceiptForm>;
  errors: FieldErrors<ReceiptForm>;
};

export default function ReceiptExpenses({ control, register, errors }: Props) {
  const { fields, append, remove } = useFieldArray({ control, name: "expenses" });

  return (
    <section className="panel">
      <div className="panel-top">
        <h2>Расходы на приход</h2>
        <p className="text-sm text-gray">Карго, грузчики, таможня</p>
      </div>

      {fields.map((field, index) => {
        const error = errors.expenses?.[index];

        return (
          <div key={field.id} className="expense">
            <div><Cell error={error?.name?.message} placeholder="Название" aria-label="Название расхода" {...register(`expenses.${index}.name`)} /></div>
            <div><Cell error={error?.amount?.message} inputMode="decimal" placeholder="0,00 $" aria-label="Сумма расхода" {...register(`expenses.${index}.amount`)} /></div>
            <button type="button" onClick={() => remove(index)} aria-label="Убрать расход" className="icon-button"><XIcon /></button>
          </div>
        );
      })}

      {fields.length < 20 && <button type="button" onClick={() => append({ name: "", amount: "" })} className="button-dark mt-3"><PlusIcon />Другой расход</button>}
    </section>
  );
}
