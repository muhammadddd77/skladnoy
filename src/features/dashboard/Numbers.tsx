import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import type { Dashboard } from "../../shared/api/types";
import { показатьДоллары } from "../../shared/lib/format";
import Glass from "../../shared/ui/Glass";
import Money from "./Money";

function взятьЦвет(money: number) {
  if (money < 0) return "text-error";
  return "text-plus";
}

export default function Numbers({ data }: { data: Dashboard }) {
  const { income, expenses, balance, profit, debt } = data;
  const max = Math.max(income.total, expenses.total);
  let text = "Получили больше, чем потратили";

  if (balance < 0) text = "Потратили больше, чем получили";

  return (
    <>
      <section className="balance">
        <h2>Итог месяца</h2>
        <p className={"balance-money " + взятьЦвет(balance)}><Money money={balance} withSign /></p>
        <p>{text}</p>
      </section>

      <Glass>
        <section className="numbers">
          <div>
            <h2>Доходы</h2>
            <p className="number"><Money money={income.total} /></p>
            <progress value={income.total} max={max} aria-hidden="true" />
            <p className="number-row">Магазины <span>{показатьДоллары(income.shops)}</span></p>
            <p className="number-row">Оптовики <span>{показатьДоллары(income.wholesale)}</span></p>
          </div>
          <div>
            <h2>Расходы</h2>
            <p className="number"><Money money={expenses.total} /></p>
            <progress value={expenses.total} max={max} aria-hidden="true" />
            <p className="number-row">Закупка <span>{показатьДоллары(expenses.purchases)}</span></p>
            <p className="number-row">Дорога <span>{показатьДоллары(expenses.receiptExpenses)}</span></p>
          </div>
          <div>
            <h2>Прибыль</h2>
            <p className={"number " + взятьЦвет(profit)}><Money money={profit} withSign /></p>
            <p>Заработали на проданном товаре</p>
          </div>
          <Link href="/wholesalers" className="debt">
            <h2>Нам должны</h2>
            <p className="number"><Money money={debt.total} /></p>
            <p>Оптовиков с долгом: {debt.debtorsCount}</p>
            <p className="debt-more">Подробнее <ArrowRightIcon /></p>
          </Link>
        </section>
      </Glass>
    </>
  );
}
