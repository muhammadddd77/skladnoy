import { Suspense } from "react";
import { ArrowLeftIcon, DownloadSimpleIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import Hall from "../../shared/ui/Hall";
import { MailButton } from "../mail";
import { взятьОптовиков } from "../wholesalers";
import { взятьНакладную } from "./actions";
import { взятьТекстПисьма } from "./getMailText";
import ShipmentSheet from "./ShipmentSheet";

const back = <Link href="/shipments" className="link back"><ArrowLeftIcon />Накладные</Link>;

async function ShipmentInfo({ id }: { id: string }) {
  const { data, error, code } = await взятьНакладную(id);

  if (!data) return <><div className="page-top">{back}</div><div className="panel"><ErrorBox text={error} code={code} /></div></>;

  const { data: wholesalers } = await взятьОптовиков();
  const wholesaler = wholesalers?.find((item) => item.id === data.recipient.id);

  return (
    <>
      <Hall photo="road">
        <div className="page-top">
          {back}
          <div className="page-buttons">
            <a href={"/shipments/" + id + "/pdf"} className="button-dark"><DownloadSimpleIcon />Скачать</a>
            <MailButton subject={"Накладная " + data.number} text={взятьТекстПисьма(data)} className="button" file={{ shipmentId: id }} />
          </div>
        </div>
      </Hall>

      <ShipmentSheet shipment={data} wholesaler={wholesaler} />
    </>
  );
}

export default function ShipmentPage({ id }: { id: string }) {
  return (
    <Suspense fallback={<Hall photo="road">{back}<Loading /></Hall>}><ShipmentInfo id={id} /></Suspense>
  );
}
