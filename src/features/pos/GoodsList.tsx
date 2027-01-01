import { PlusIcon } from "@phosphor-icons/react";
import Image from "next/image";
import box from "../../3d/box.webp";
import { показатьДеньги, показатьКоличество } from "../../shared/lib/format";
import type { ShopProduct } from "./countCart";

type Props = {
  products: ShopProduct[];
  isSelling: boolean;
  getCount: (id: string) => number;
  onAdd: (product: ShopProduct) => void;
};

function взятьЦвет(quantity: number) {
  if (quantity === 0) return "text-error";
  if (quantity < 5) return "text-sand";
  return "text-plus";
}

function взятьКлассПлюса(quantity: number, count: number) {
  if (quantity === 0) return "goods-plus goods-plus-empty";
  if (count > 0) return "goods-plus goods-plus-chosen";
  return "goods-plus";
}

export default function GoodsList({ products, isSelling, getCount, onAdd }: Props) {
  if (products.length === 0) return <p className="py-4 text-gray">Ничего не нашли. Проверьте название или код.</p>;

  return (
    <ul className="tabular-nums">
      {products.map((product) => {
        const count = getCount(product.id);

        return (
          <li key={product.id} className="border-t border-(--line)">
            <button onClick={() => onAdd(product)} disabled={isSelling || count >= product.quantity} className="goods-row">
              <Image src={product.photo || box} alt="" width={52} height={52} unoptimized className="size-13 shrink-0 rounded-lg object-cover" />
              <span className="min-w-0 flex-1">
                <b className="block font-medium wrap-anywhere">{product.name}</b>
                <span className="text-sm text-gray">{product.code}{product.color && ", " + product.color}</span>
              </span>
              <span className="goods-price">
                <span className={"text-sm " + взятьЦвет(product.quantity)}>{product.quantity > 0 ? показатьКоличество(product.quantity) : "нет"}</span>
                <b className="min-w-20 text-right font-semibold">{показатьДеньги(product.price)}</b>
              </span>
              <span className={взятьКлассПлюса(product.quantity, count)}>
                <PlusIcon weight="bold" />{count > 0 && count}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
