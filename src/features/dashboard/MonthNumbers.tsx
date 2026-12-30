import type { Answer, Dashboard } from "../../shared/api/types";
import { getMonthBefore } from "../../shared/lib/format";
import ErrorBox from "../../shared/ui/ErrorBox";
import { getDashboard } from "./actions";
import IncomeChart from "./IncomeChart";
import Numbers from "./Numbers";

type Props = {
  month: string;
  answer: Promise<Answer<Dashboard>>;
};

export default async function MonthNumbers({ month, answer }: Props) {
  const { data, error } = await answer;

  if (!data) return <div className="panel"><ErrorBox text={error} /></div>;

  const { data: old } = await getDashboard(getMonthBefore(month));

  return (
    <>
      <Numbers data={data} />
      <IncomeChart days={data.incomeByDay} oldDays={old?.incomeByDay || []} month={month} />
    </>
  );
}
