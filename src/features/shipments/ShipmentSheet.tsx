import { WarehouseIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import type { ShipmentDetails, Wholesaler } from "../../shared/api/types";
import { showDate, showMoney, showQty } from "../../shared/lib/format";
import Paper from "../../shared/ui/Paper";
import { showPhone } from "../wholesalers/showPhone";

type Props = {
  shipment: ShipmentDetails;
  wholesaler?: Wholesaler;
};

const label = "text-[13px] font-normal text-gray";

export default function ShipmentSheet({ shipment, wholesaler }: Props) {
  return (
    <Paper className="mx-auto -mt-50 max-w-205 px-5 py-7 md:-mt-67 md:px-14 md:py-12">
      <header className="mb-7 flex items-center justify-between gap-4 border-b-2 pb-4">
        <p className="flex items-center gap-2.5 font-semibold"><WarehouseIcon className="size-6" />Склад и продажи</p>
        <p>{showDate(shipment.createdAt)}</p>
      </header>

      <h1 className="title">Накладная {shipment.number}</h1>

      <dl className="mt-6 mb-8 flex flex-wrap gap-x-16 gap-y-5 font-medium">
        <div><dt className={label}>Откуда</dt><dd>Склад</dd></div>
        <div>
          <dt className={label}>Кому</dt>
          <dd>{shipment.recipient.name}</dd>
          {wholesaler?.shopName && <dd>{wholesaler.shopName}</dd>}
          {wholesaler && <dd>{showPhone(wholesaler.phone)}</dd>}
        </div>
        {wholesaler && shipment.orderId && <div><dt className={label}>Основание</dt><dd><Link href={"/orders/" + shipment.orderId} className="underline underline-offset-4">Открыть заказ</Link></dd></div>}
      </dl>

      <table className="list">
        <thead>
          <tr>
            <th>Товар</th>
            <th>Кол-во</th>
            <th>Цена</th>
            <th>Сумма</th>
          </tr>
        </thead>
        <tbody>
          {shipment.items.map((item) => (
            <tr key={item.product.id}>
              <td className="left max-md:!col-span-1">{item.product.name}</td>
              <td className="max-md:order-2">{showQty(item.quantity)}<span className="md:hidden"> по {showMoney(item.price)}</span></td>
              <td className="max-md:hidden">{showMoney(item.price)}</td>
              <td className="max-md:order-1 max-md:!text-right">{showMoney(item.sum)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="flex items-baseline justify-end gap-5 border-t-2 pt-4">Итого <b className="font-title text-[22px] font-medium">{showMoney(shipment.total)}</b></p>
      <footer className="mt-18 grid grid-cols-2 gap-5 text-[13px] text-gray md:gap-10">
        <p className="border-t pt-2">Отпустил</p>
        <p className="border-t pt-2">Получил</p>
      </footer>
    </Paper>
  );
}
