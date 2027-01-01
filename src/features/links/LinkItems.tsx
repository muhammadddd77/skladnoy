import { CheckIcon } from "@phosphor-icons/react";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { Product } from "../../shared/api/types";
import { показатьКоличество } from "../../shared/lib/format";
import Cell from "../../shared/ui/Cell";
import type { LinkData, LinkItem } from "./schema";

type Props = {
  products: Product[];
  items: LinkItem[];
  search: string;
  register: UseFormRegister<LinkData>;
  errors: FieldErrors<LinkData>;
};

export default function LinkItems({ products, items, search, register, errors }: Props) {
  return (
    <ul className="tabular-nums">
      {products.map((product, index) => {
        const { isChosen, price } = items[index];
        const stock = product.warehouseQty > 0 ? показатьКоличество(product.warehouseQty) : "Нет на складе";

        return (
          <li key={product.id} hidden={!product.name.toLowerCase().includes(search.toLowerCase())} className="border-t border-(--line)">
            <div className="link-row">
              <label>
                <span className="link-check">
                  <input type="checkbox" {...register(`items.${index}.isChosen`)} />
                  <CheckIcon weight="bold" />
                </span>
                <span className="wrap-anywhere">
                  <span className="font-medium">{product.name}</span>
                  <span className="phone-only block text-sm text-gray">{stock}</span>
                </span>
              </label>
              <p className="phone-hide text-right text-gray">{stock}</p>
              <div className="justify-self-end">
                <Cell error={errors.items?.[index]?.price?.message} readOnly={!isChosen} tabIndex={isChosen ? 0 : -1} inputMode="decimal" defaultValue={price} aria-label={"Цена в ссылке: " + product.name} {...register(`items.${index}.price`)} />
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
