import { Suspense } from "react";
import Loading from "../../shared/ui/Loading";
import Hero from "./Hero";
import HomePhoto from "./HomePhoto";
import MonthNumbers from "./MonthNumbers";
import NewOrders from "./NewOrders";
import NewReturns from "./NewReturns";
import TopProducts from "./TopProducts";

export default function Dashboard({ month }: { month: string }) {
  return (
    <>
      <HomePhoto>
        <Hero month={month} />
        <Suspense key={month} fallback={<Loading />}><MonthNumbers month={month} /></Suspense>
      </HomePhoto>

      <div className="home-bottom">
        <NewOrders />
        <Suspense><NewReturns /></Suspense>
        <Suspense key={month}><TopProducts month={month} /></Suspense>
      </div>
    </>
  );
}
