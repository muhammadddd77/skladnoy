import { взятьПрошлыйМесяц } from "../../shared/lib/format";
import ErrorBox from "../../shared/ui/ErrorBox";
import { взятьГлавную } from "./actions";
import IncomeChart from "./IncomeChart";
import Numbers from "./Numbers";

export default async function MonthNumbers({ month }: { month: string }) {
  const { data, error } = await взятьГлавную(month);

  if (!data) return <div className="panel"><ErrorBox text={error} /></div>;

  const { data: old } = await взятьГлавную(взятьПрошлыйМесяц(month));

  return (
    <>
      <Numbers data={data} />
      <IncomeChart days={data.incomeByDay} oldDays={old?.incomeByDay || []} month={month} />
    </>
  );
}
