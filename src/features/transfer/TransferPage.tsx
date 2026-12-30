import { Suspense } from "react";
import Loading from "../../shared/ui/Loading";
import { getShops } from "../shops";
import Transfer from "./Transfer";

async function TransferForm() {
  const { data, error } = await getShops();
  return <Transfer shops={data || []} shopsError={error} />;
}

export default function TransferPage() {
  return (
    <>
      <div className="page-top">
        <h1 className="title">Выход со склада</h1>
      </div>

      <Suspense fallback={<div className="panel"><Loading /></div>}><TransferForm /></Suspense>
    </>
  );
}
