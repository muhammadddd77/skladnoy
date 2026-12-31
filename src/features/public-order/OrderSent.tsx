import { CheckCircleIcon } from "@phosphor-icons/react";
import photo from "../../3d/rolik.webp";
import type { PublicOrder } from "../../shared/api/types";
import OrderSheet from "./OrderSheet";

const film = new URL("../../3d/rolik.mp4", import.meta.url).href;

type Props = {
  order: PublicOrder;
  name: string;
  phone: string;
  onRepeat: () => void;
};

export default function OrderSent({ order, name, phone, onRepeat }: Props) {
  const lines = order.items.map((item) => ({ id: item.product.id, name: item.product.name, quantity: item.quantity, sum: item.sum }));
  const quantity = lines.reduce((sum, line) => sum + line.quantity, 0);

  return (
    <div className="mx-auto max-w-130">
      <video src={film} poster={photo.src} autoPlay muted playsInline className="mb-5 aspect-video w-full rounded-2xl object-cover motion-reduce:hidden" />

      <OrderSheet title={"Заказ " + order.number} lines={lines} quantity={quantity} total={order.total}>
        <p role="status" className="mb-4 flex items-center gap-2 font-semibold text-[#14703a]"><CheckCircleIcon weight="fill" className="size-6 shrink-0" />Заказ отправлен. Продавец получил его.</p>
        <p className="mb-5 wrap-anywhere">{name}, {phone}</p>
        <button type="button" onClick={onRepeat} className="button !h-11 w-full">Изменить и отправить ещё раз</button>
        <p className="mt-2 text-sm text-gray">Получится новый заказ, этот останется у продавца.</p>
      </OrderSheet>
    </div>
  );
}
