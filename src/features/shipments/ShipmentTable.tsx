import Link from "next/link";
import type { Shipment } from "../../shared/api/types";
import { showDateTime, showMoney } from "../../shared/lib/format";

export default function ShipmentTable({ shipments }: { shipments: Shipment[] }) {
  return (
    <table className="list">
      <thead>
        <tr>
          <th>Номер</th>
          <th className="words">Кому</th>
          <th className="words">Дата</th>
          <th>Позиций</th>
          <th>Сумма</th>
        </tr>
      </thead>
      <tbody>
        {shipments.map((shipment) => (
          <tr key={shipment.id}>
            <td className="left max-md:!col-span-1"><Link href={"/shipments/" + shipment.id} className="product-link">{shipment.number}</Link></td>
            <td className="words max-md:order-2">{shipment.recipient.name}</td>
            <td className="words max-md:order-3 max-md:text-sm max-md:text-gray">{showDateTime(shipment.createdAt)}</td>
            <td className="max-md:hidden">{shipment.itemsCount}</td>
            <td className="font-medium max-md:order-1 max-md:!text-right">{showMoney(shipment.total)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
