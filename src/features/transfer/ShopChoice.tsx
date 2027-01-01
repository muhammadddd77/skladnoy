import { StorefrontIcon } from "@phosphor-icons/react";
import type { Shop } from "../../shared/api/types";
import { показатьКоличество } from "../../shared/lib/format";

type Props = {
  shops: Shop[];
  shopId: string;
  onChoose: (id: string) => void;
};

export default function ShopChoice({ shops, shopId, onChoose }: Props) {
  return (
    <div className="choices">
      {shops.map((shop) => (
        <button key={shop.id} type="button" onClick={() => onChoose(shop.id)} aria-pressed={shop.id === shopId} className="choice">
          <StorefrontIcon />
          <span><b>{shop.name}</b><small>Сейчас {показатьКоличество(shop.stockQty)}</small></span>
        </button>
      ))}
    </div>
  );
}
