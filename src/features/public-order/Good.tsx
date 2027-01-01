import Image from "next/image";
import type { UseFormRegisterReturn } from "react-hook-form";
import box from "../../3d/box.webp";
import { показатьДеньги, показатьКоличество } from "../../shared/lib/format";
import { взятьПлюс } from "../../shared/lib/numbers";
import Quantity from "./Quantity";
import type { OrderItem } from "./schema";

type Props = {
  item: OrderItem;
  error?: string;
  field: UseFormRegisterReturn;
  onChange: (quantity: string) => void;
};

export default function Good({ item, error, field, onChange }: Props) {
  const quantity = взятьПлюс(item.quantity);

  return (
    <li className={quantity > 0 ? "price-card price-card-chosen" : "price-card"}>
      <figure className="price-photo">
        <Image src={item.photo || box} alt={item.photo ? item.name : ""} fill unoptimized sizes="(max-width: 640px) 100vw, 860px" />
        {!item.photo && <figcaption>Фото пока нет</figcaption>}
        {quantity > 0 && <p className="price-count">{показатьКоличество(quantity)}</p>}
      </figure>

      <div className="p-5">
        <div className="mb-4 flex min-h-12 items-start justify-between gap-4">
          <div>
            <h2 className="text-lg leading-6 font-semibold wrap-anywhere">{item.name}</h2>
            <p className="text-gray">{item.color}</p>
          </div>
          <p className="font-title text-xl leading-7 font-medium whitespace-nowrap">{показатьДеньги(item.price)}</p>
        </div>

        <Quantity name={item.name} quantity={item.quantity} field={field} onChange={onChange} />
        <p role="alert" className="text-sm text-error not-empty:mt-2">{error}</p>
      </div>
    </li>
  );
}
