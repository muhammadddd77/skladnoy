import { Suspense } from "react";
import { PlusIcon, UserPlusIcon } from "@phosphor-icons/react/ssr";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import { взятьКассиров, взятьМагазины } from "./actions";
import CashierButton from "./CashierButton";
import CashierTable from "./CashierTable";
import ShopButton from "./ShopButton";
import ShopCard from "./ShopCard";

async function ShopList() {
  const { data, error } = await взятьМагазины();
  const { data: cashiers } = await взятьКассиров();

  if (!data) return <div className="panel"><ErrorBox text={error} /></div>;
  if (data.length === 0) return <p className="panel text-gray">Магазинов пока нет. Добавьте первый, чтобы отправить туда товар.</p>;

  return data.map((shop, index) => <ShopCard key={shop.id} shop={shop} cashiers={cashiers} photo={index % 2 === 0 ? "shop-photo" : "shop-photo shop-photo-two"} />);
}

async function CashierList() {
  const { data, error } = await взятьКассиров();

  if (!data) return <ErrorBox text={error} />;
  if (data.length === 0) return <p className="text-gray">Кассиров пока нет. Добавьте первого, и он сможет войти в кассу.</p>;

  return <CashierTable cashiers={data} />;
}

export default function Shops() {
  return (
    <>
      <div className="page-top">
        <h1 className="title">Магазины и кассиры</h1>
        <div className="page-buttons">
          <CashierButton><UserPlusIcon />Кассир</CashierButton>
          <ShopButton className="button"><PlusIcon />Магазин</ShopButton>
        </div>
      </div>

      <div className="shops">
        <Suspense fallback={<div className="panel"><Loading /></div>}><ShopList /></Suspense>
      </div>

      <section className="panel">
        <div className="panel-top">
          <h2>Кассиры</h2>
        </div>

        <Suspense fallback={<Loading />}><CashierList /></Suspense>
      </section>
    </>
  );
}
