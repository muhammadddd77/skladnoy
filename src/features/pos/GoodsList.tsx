import { PlusIcon } from "@phosphor-icons/react";
import Image from "next/image";
import box from "../../3d/box.webp";
import { showMoney, showQty } from "../../shared/lib/format";
import type { ShopProduct } from "./getLines";

type Props = {
  products: ShopProduct[];
  isSelling: boolean;
  getCount: (id: string) => number;
  onAdd: (product: ShopProduct) => void;
};

function getColor(quantity: number) {
  if (quantity === 0) return "text-error";
  if (quantity < 5) return "text-sand";
  return "text-plus";
}

export default function GoodsList({ products, isSelling, getCount, onAdd }: Props) {
  if (products.length === 0) return <p className="py-4 text-gray">Ничего не нашли. Проверьте название или код.</p>;

  return (
    <ul className="tabular-nums">
      {products.map((product) => {
        const count = getCount(product.id);

        return (
          <li key={product.id} className="border-t border-(--line)">
            <button onClick={() => onAdd(product)} disabled={isSelling || count >= product.quantity} className="flex w-full items-center gap-3 rounded-xl px-2 py-2.5 text-left transition hover:bg-(--hover) active:scale-[0.99] disabled:cursor-default disabled:hover:bg-transparent">
              <Image src={product.photo || box} alt="" width={52} height={52} unoptimized className="size-13 shrink-0 rounded-lg object-cover" />
              <span className="min-w-0 flex-1">
                <b className="block font-medium wrap-anywhere">{product.name}</b>
                <span className="text-sm text-gray">{product.code}{product.color && ", " + product.color}</span>
              </span>
              <span className="flex items-center gap-x-5 whitespace-nowrap max-md:flex-col max-md:items-end">
                <span className={"text-sm " + getColor(product.quantity)}>{product.quantity > 0 ? showQty(product.quantity) : "нет"}</span>
                <b className="min-w-20 text-right font-semibold">{showMoney(product.price)}</b>
              </span>
              <span className={"flex h-11 w-14 shrink-0 items-center justify-center gap-1 rounded-xl border font-semibold " + (count > 0 ? "border-shops bg-(--active) text-sand" : "border-(--line-strong)") + (product.quantity === 0 ? " invisible max-md:hidden" : "")}>
                <PlusIcon weight="bold" />{count > 0 && count}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
