import { CheckIcon } from "@phosphor-icons/react";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { Product } from "../../shared/api/types";
import { showQty } from "../../shared/lib/format";
import Cell from "../../shared/ui/Cell";
import type { LinkData } from "./schema";

type Props = {
  products: Product[];
  items: LinkData["items"];
  search: string;
  register: UseFormRegister<LinkData>;
  errors: FieldErrors<LinkData>;
};

export default function LinkItems({ products, items, search, register, errors }: Props) {
  return (
    <ul className="tabular-nums">
      {products.map((product, index) => {
        const { isChosen, price } = items[index];
        const stock = product.warehouseQty > 0 ? showQty(product.warehouseQty) : "Нет на складе";

        return (
          <li key={product.id} hidden={!product.name.toLowerCase().includes(search.toLowerCase())} className="border-t border-(--line)">
            <div className="grid grid-cols-[1fr_112px] items-center gap-3 md:grid-cols-[1fr_120px_128px] md:gap-5">
              <label className="flex min-h-15 cursor-pointer items-center gap-3.5 py-2 hover:text-sand">
                <span className="relative size-5 shrink-0">
                  <input type="checkbox" className="peer block size-5 cursor-pointer appearance-none rounded-md border border-(--line-strong) bg-(--input) transition checked:border-shops checked:bg-shops" {...register(`items.${index}.isChosen`)} />
                  <CheckIcon weight="bold" className="pointer-events-none absolute inset-1 size-3 text-white opacity-0 peer-checked:opacity-100" />
                </span>
                <span className="wrap-anywhere">
                  <span className="font-medium">{product.name}</span>
                  <span className="block text-sm text-gray md:hidden">{stock}</span>
                </span>
              </label>
              <p className="hidden text-right text-gray md:block">{stock}</p>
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
