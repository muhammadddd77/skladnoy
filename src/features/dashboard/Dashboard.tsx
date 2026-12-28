import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router";
import { queryKeys } from "../../shared/api/queryKeys";
import { getCurrentMonth } from "../../shared/lib/format";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import { getDashboard } from "./api";
import Hero from "./Hero";
import IncomeChart from "./IncomeChart";
import NewOrders from "./NewOrders";
import NewReturns from "./NewReturns";
import Numbers from "./Numbers";
import TopProducts from "./TopProducts";

export default function Dashboard() {
  const [params, setParams] = useSearchParams();
  const month = params.get("month") || getCurrentMonth();
  const { data, error, isPending, refetch } = useQuery({ queryKey: [queryKeys.dashboard, month], queryFn: () => getDashboard(month) });

  return (
    <>
      <Hero month={month} onChange={(newMonth) => setParams({ month: newMonth })} />

      <div className="flex flex-col gap-5">
        {isPending && <div className="panel"><Loading /></div>}
        {error && <div className="panel"><ErrorBox error={error} onRetry={refetch} /></div>}
        {data && <Numbers data={data} />}

        <NewOrders />
        <NewReturns />

        {data && (
          <div className="chart-and-top">
            <IncomeChart days={data.incomeByDay} />
            <TopProducts products={data.topProducts} />
          </div>
        )}
      </div>
    </>
  );
}
