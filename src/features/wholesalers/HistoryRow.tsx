import Link from "next/link";
import { показатьДату, показатьДеньги } from "../../shared/lib/format";
import type { HistoryItem } from "../../shared/lib/getHistory";
import { MailButton } from "../mail";
import { взятьТекстОплаты, взятьТекстНакладной } from "./getMailText";

type Props = {
  row: HistoryItem;
  wholesalerId: string;
  name: string;
};

export default function HistoryRow({ row, wholesalerId, name }: Props) {
  const isShipment = row.number !== "";
  const sum = показатьДеньги(Math.abs(row.sum));

  return (
    <tr>
      <td className="left">
        {isShipment && <Link href={"/shipments/" + row.id} className="product-link">Накладная {row.number}</Link>}
        {!isShipment && <span className="text-plus">Оплата</span>}
      </td>
      <td className="words phone-2 phone-small">{показатьДату(row.date)}</td>
      <td className="phone-1">
        {isShipment && <span>+{sum}</span>}
        {!isShipment && <span className="text-plus">−{sum}</span>}
      </td>
      <td className="phone-3 font-medium max-md:text-sm"><span className="phone-only font-normal text-gray">Долг </span>{показатьДеньги(Math.abs(row.debt))}</td>
      <td className="wide phone-last">
        <div className="list-buttons history-button">
          {isShipment && <MailButton label="Отправить" subject={"Накладная " + row.number} text={взятьТекстНакладной(name, row.number, row.date, row.sum, row.debt)} file={{ shipmentId: row.id }} className="link" />}
          {!isShipment && <MailButton label="Отправить" subject="Квитанция об оплате" text={взятьТекстОплаты(name, row.date, -row.sum, row.debt)} file={{ paymentId: row.id, wholesalerId }} className="link" />}
        </div>
      </td>
    </tr>
  );
}
