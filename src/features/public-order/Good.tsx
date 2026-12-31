import Image from "next/image";
import type { UseFormRegisterReturn } from "react-hook-form";
import box from "../../3d/box.webp";
import { showMoney, showQty } from "../../shared/lib/format";
import { getPlus } from "../../shared/lib/numbers";
import Quantity from "./Quantity";
import type { OrderItem } from "./schema";

type Props = {
  item: OrderItem;
  error?: string;
  field: UseFormRegisterReturn;
  onChange: (quantity: string) => void;
};

const card = "group overflow-hidden rounded-2xl border bg-(image:--panel) transition duration-300";

export default function Good({ item, error, field, onChange }: Props) {
  const quantity = getPlus(item.quantity);
  const border = quantity > 0 ? " border-shops shadow-[0_0_0_1px_var(--color-shops)]" : " border-(--line)";

  return (
    <li className={card + border}>
      <figure className="relative aspect-square overflow-hidden bg-[#b5aca0]">
        <Image src={item.photo || box} alt={item.photo ? item.name : ""} fill unoptimized sizes="(max-width: 640px) 100vw, 860px" className="object-cover transition duration-700 ease-out group-hover:scale-104 motion-reduce:transition-none" />
        {!item.photo && <figcaption className="absolute bottom-4 left-5 text-sm font-medium text-[#1b232a]">Фото пока нет</figcaption>}
        {quantity > 0 && <p className="absolute top-4 right-4 rounded-lg bg-[#8a4f18] px-3 py-1.5 font-semibold text-[#fff3e6] tabular-nums transition duration-300 ease-out starting:scale-50 starting:opacity-0">{showQty(quantity)}</p>}
      </figure>

      <div className="p-5">
        <div className="mb-4 flex min-h-12 items-start justify-between gap-4">
          <div>
            <h2 className="text-lg leading-6 font-semibold wrap-anywhere">{item.name}</h2>
            <p className="text-gray">{item.color}</p>
          </div>
          <p className="font-title text-xl leading-7 font-medium whitespace-nowrap">{showMoney(item.price)}</p>
        </div>

        <Quantity name={item.name} quantity={item.quantity} field={field} onChange={onChange} />
        <p role="alert" className="text-sm text-error not-empty:mt-2">{error}</p>
      </div>
    </li>
  );
}
