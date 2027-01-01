import { MinusIcon, PlusIcon } from "@phosphor-icons/react";
import type { UseFormRegisterReturn } from "react-hook-form";
import { взятьПлюс } from "../../shared/lib/numbers";

type Props = {
  name: string;
  quantity: string;
  field: UseFormRegisterReturn;
  onChange: (quantity: string) => void;
};

export default function Quantity({ name, quantity, field, onChange }: Props) {
  const number = взятьПлюс(quantity);

  function добавить(count: number) {
    const newNumber = number + count;

    if (newNumber > 0) onChange(String(newNumber));
    else onChange("");
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="price-buttons">
        <button type="button" disabled={number === 0} onClick={() => добавить(-1)} aria-label={"Меньше: " + name}><MinusIcon weight="bold" /></button>
        <input inputMode="numeric" placeholder="0" aria-label={"Количество: " + name} {...field} />
        <button type="button" onClick={() => добавить(1)} aria-label={"Больше: " + name}><PlusIcon weight="bold" /></button>
      </div>
      <button type="button" onClick={() => добавить(10)} aria-label={"Добавить 10: " + name} className="button-dark tall">+10</button>
      <button type="button" onClick={() => добавить(50)} aria-label={"Добавить 50: " + name} className="button-dark tall">+50</button>
    </div>
  );
}
