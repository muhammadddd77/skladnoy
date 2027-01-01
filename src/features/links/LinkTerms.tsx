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
      <div className="link-terms">
        {terms.map((term) => (
          <label key={term.text}>
            <input type="radio" value={term.days} defaultChecked={term.days === days} className="sr-only" {...register("days")} />
            {term.text}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
