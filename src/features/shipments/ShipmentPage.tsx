import { Suspense } from "react";
import { ArrowLeftIcon, DownloadSimpleIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import Hall from "../../shared/ui/Hall";
import { MailButton } from "../mail";
import { getWholesalers } from "../wholesalers";
import { getShipment } from "./actions";
import { getMailText } from "./getMailText";
import ShipmentSheet from "./ShipmentSheet";

const back = <Link href="/shipments" className="link back"><ArrowLeftIcon />Накладные</Link>;

async function ShipmentInfo({ id }: { id: string }) {
  const { data, error, code } = await getShipment(id);

  if (!data) {
    return (
      <>
        <div className="page-top">{back}</div>
        <div className="panel"><ErrorBox text={error} code={code} /></div>
      </>
    );
  }

  const { data: wholesalers } = await getWholesalers();
  const wholesaler = wholesalers?.find((item) => item.id === data.recipient.id);

  return (
    <>
      <Hall photo="road">
        <div className="page-top">
          {back}
          <div className="page-buttons">
            <a href={"/shipments/" + id + "/pdf"} className="button-dark"><DownloadSimpleIcon />Скачать</a>
            <MailButton subject={"Накладная " + data.number} text={getMailText(data)} className="button" shipmentId={id} />
          </div>
        </div>
      </Hall>

      <ShipmentSheet shipment={data} wholesaler={wholesaler} />
    </>
  );
}

function ShipmentLoading() {
  return (
    <Hall photo="road">
      {back}
      <Loading />
    </Hall>
  );
}

export default function ShipmentPage({ id }: { id: string }) {
  return <Suspense fallback={<ShipmentLoading />}><ShipmentInfo id={id} /></Suspense>;
}
