import { WarehouseIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import type { ShipmentDetails, Wholesaler } from "../../shared/api/types";
import { показатьДату, показатьДеньги, показатьКоличество } from "../../shared/lib/format";
import { показатьТелефон } from "../../shared/lib/phone";
import Paper from "../../shared/ui/Paper";

type Props = {
  shipment: ShipmentDetails;
  wholesaler?: Wholesaler;
};

export default function ShipmentSheet({ shipment, wholesaler }: Props) {
  return (
    <Paper className="shipment-paper">
      <header className="mb-7 flex items-center justify-between gap-4 border-b-2 pb-4">
        <p className="flex items-center gap-2.5 font-semibold"><WarehouseIcon className="size-6" />Склад и продажи</p>
        <p>{показатьДату(shipment.createdAt)}</p>
      </header>

      <h1 className="title">Накладная {shipment.number}</h1>

      <dl className="shipment-sides">
        <div><dt>Откуда</dt><dd>Склад</dd></div>
        <div>
          <dt>Кому</dt>
          <dd>{shipment.recipient.name}</dd>
          {wholesaler?.shopName && <dd>{wholesaler.shopName}</dd>}
          {wholesaler && <dd>{показатьТелефон(wholesaler.phone)}</dd>}
        </div>
        {wholesaler && shipment.orderId && <div><dt>Основание</dt><dd><Link href={"/orders/" + shipment.orderId} className="underline underline-offset-4">Открыть заказ</Link></dd></div>}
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
              <td className="left">{item.product.name}</td>
              <td className="phone-2">{показатьКоличество(item.quantity)}<span className="phone-only"> по {показатьДеньги(item.price)}</span></td>
              <td className="phone-hide">{показатьДеньги(item.price)}</td>
              <td className="phone-1">{показатьДеньги(item.sum)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="flex items-baseline justify-end gap-5 border-t-2 pt-4">Итого <b className="font-title text-[22px] font-medium">{показатьДеньги(shipment.total)}</b></p>
      <footer className="shipment-signs">
        <p>Отпустил</p>
        <p>Получил</p>
      </footer>
    </Paper>
  );
}
