import { MinusIcon, PlusIcon } from "@phosphor-icons/react";
import type { UseFormRegisterReturn } from "react-hook-form";
import { getPlus } from "../../shared/lib/numbers";

type Props = {
  name: string;
  quantity: string;
  field: UseFormRegisterReturn;
  onChange: (quantity: string) => void;
};

const button = "grid size-11 shrink-0 place-items-center rounded-lg transition hover:bg-(--hover) active:scale-90 disabled:opacity-40";

export default function Quantity({ name, quantity, field, onChange }: Props) {
  const number = getPlus(quantity);

  function add(count: number) {
    onChange(String(Math.max(number + count, 0) || ""));
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex items-center rounded-xl border border-(--line-strong) bg-(--input) focus-within:border-sand">
        <button type="button" disabled={number === 0} onClick={() => add(-1)} aria-label={"Меньше: " + name} className={button}><MinusIcon weight="bold" /></button>
        <input inputMode="numeric" placeholder="0" aria-label={"Количество: " + name} className="h-11 w-16 bg-transparent text-center text-lg font-semibold tabular-nums outline-none" {...field} />
        <button type="button" onClick={() => add(1)} aria-label={"Больше: " + name} className={button}><PlusIcon weight="bold" /></button>
      </div>
      <button type="button" onClick={() => add(10)} aria-label={"Добавить 10: " + name} className="button-dark !h-11">+10</button>
      <button type="button" onClick={() => add(50)} aria-label={"Добавить 50: " + name} className="button-dark !h-11">+50</button>
    </div>
  );
}
