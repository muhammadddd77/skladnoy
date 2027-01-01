import { показатьДоллары, показатьПроцент } from "../../shared/lib/format";
import { посчитатьДоход } from "./countIncome";
import type { IncomeDay } from "./countIncome";
import Money from "./Money";

type Props = {
  title: string;
  data: IncomeDay[];
  chosen?: IncomeDay;
};

export default function IncomeSum({ title, data, chosen }: Props) {
  const { total, before, shops, wholesale, growth } = посчитатьДоход(chosen ? [chosen] : data);

  return (
    <div>
      <h2>{title}</h2>
      <p className="income-money">
        <span hidden={Boolean(chosen)}><Money money={посчитатьДоход(data).total} /></span>
        {chosen && показатьДоллары(total)}
        {before > 0 && growth >= 0 && <b className="income-growth">+{показатьПроцент(growth)}</b>}
        {before > 0 && growth < 0 && <b className="income-growth income-fall">−{показатьПроцент(-growth)}</b>}
      </p>
      <p className="text-gray">Магазины {показатьДоллары(shops)}, оптовики {показатьДоллары(wholesale)}</p>
    </div>
  );
}
