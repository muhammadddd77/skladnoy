import Link from "next/link";
import type { Shipment } from "../../shared/api/types";
import { показатьДатуИВремя, показатьДеньги } from "../../shared/lib/format";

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
            <td className="left"><Link href={"/shipments/" + shipment.id} className="product-link">{shipment.number}</Link></td>
            <td className="words phone-2">{shipment.recipient.name}</td>
            <td className="words phone-3 phone-small">{показатьДатуИВремя(shipment.createdAt)}</td>
            <td className="phone-hide">{shipment.itemsCount}</td>
            <td className="font-medium phone-1">{показатьДеньги(shipment.total)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
