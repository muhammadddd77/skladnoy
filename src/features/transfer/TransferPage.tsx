import { Suspense } from "react";
import Hall from "../../shared/ui/Hall";
import Loading from "../../shared/ui/Loading";
import { взятьМагазины } from "../shops";
import Transfer from "./Transfer";

async function TransferForm() {
  const { data, error } = await взятьМагазины();
  return <Transfer shops={data || []} shopsError={error} />;
}

export default function TransferPage() {
  return (
    <>
      <Hall photo="road">
        <div className="mt-auto">
          <h1>Выход со склада</h1>
          <p>Выберите магазин и товар, накладная соберётся сама</p>
        </div>
      </Hall>

      <Suspense fallback={<div className="panel"><Loading /></div>}><TransferForm /></Suspense>
    </>
  );
}
