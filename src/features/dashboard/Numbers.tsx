import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react";
import type { Dashboard } from "../../shared/api/types";
import { showMoney } from "../../shared/lib/format";
import Money from "./Money";

function getColor(money: number) {
  if (money < 0) return "number text-error";
  return "number text-plus";
}

export default function Numbers({ data }: { data: Dashboard }) {
  return (
    <div className="numbers">
      <section className="panel numbers-list">
        <div>
          <h2>Доходы</h2>
          <p className="number"><Money money={data.income.total} /></p>
          <p>магазины {showMoney(data.income.shops)}</p>
          <p>оптовики {showMoney(data.income.wholesale)}</p>
        </div>
        <div>
          <h2>Расходы</h2>
          <p className="number"><Money money={data.expenses.total} /></p>
          <p>закупка {showMoney(data.expenses.purchases)}</p>
          <p>на приход {showMoney(data.expenses.receiptExpenses)}</p>
        </div>
        <div>
          <h2>Итог месяца</h2>
          <p className={getColor(data.balance)}><Money money={data.balance} withSign /></p>
          <p>доходы минус расходы</p>
        </div>
        <div>
          <h2>Прибыль</h2>
          <p className={getColor(data.profit)}><Money money={data.profit} withSign /></p>
          <p>заработок на проданном товаре</p>
        </div>
      </section>

      <Link href="/wholesalers" className="debt">
        <h2>Долг оптовиков</h2>
        <p className="number"><Money money={data.debt.total} /></p>
        <p>должников: {data.debt.debtorsCount}</p>
        <p className="debt-more">Подробнее <ArrowRightIcon /></p>
      </Link>
    </div>
  );
}
