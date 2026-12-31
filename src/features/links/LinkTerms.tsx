import type { UseFormRegister } from "react-hook-form";
import type { LinkData } from "./schema";

type Props = {
  days: string;
  register: UseFormRegister<LinkData>;
};

const terms = [
  { days: "7", text: "7 дней" },
  { days: "14", text: "14 дней" },
  { days: "30", text: "30 дней" },
  { days: "", text: "Без срока" },
];

export default function LinkTerms({ days, register }: Props) {
  return (
    <fieldset className="mb-6">
      <legend className="h-6 text-sm text-gray">Сколько действует</legend>
      <div className="grid h-11 grid-cols-4 rounded-xl bg-field p-1">
        {terms.map((term) => (
          <label key={term.text} className="grid cursor-pointer place-items-center rounded-lg text-[13px] font-medium whitespace-nowrap text-gray transition hover:text-text has-checked:bg-(--chosen) has-checked:text-text has-focus-visible:outline-2 has-focus-visible:outline-sand">
            <input type="radio" value={term.days} defaultChecked={term.days === days} className="sr-only" {...register("days")} />
            {term.text}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
