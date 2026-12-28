import { Link } from "react-router";
import { ArrowRightIcon } from "@phosphor-icons/react";
import type { Dashboard } from "../../shared/api/types";
import { showMoney } from "../../shared/lib/format";

function showWithSign(money: number) {
  if (money > 0) return "+" + showMoney(money);
  if (money < 0) return "−" + showMoney(-money);
  return showMoney(money);
}

export default function Numbers({ data }: { data: Dashboard }) {
  return (
    <div className="numbers">
      <section className="panel numbers-list">
        <div>
          <h2>Доходы</h2>
          <p className="number">{showMoney(data.income.total)}</p>
          <p>магазины {showMoney(data.income.shops)}</p>
          <p>оптовики {showMoney(data.income.wholesale)}</p>
        </div>
        <div>
          <h2>Расходы</h2>
          <p className="number">{showMoney(data.expenses.total)}</p>
          <p>закупка {showMoney(data.expenses.purchases)}</p>
          <p>на приход {showMoney(data.expenses.receiptExpenses)}</p>
        </div>
        <div>
          <h2>Итог месяца</h2>
          <p className={data.balance < 0 ? "number text-error" : "number text-plus"}>{showWithSign(data.balance)}</p>
          <p>доходы минус расходы</p>
        </div>
        <div>
          <h2>Прибыль</h2>
          <p className={data.profit < 0 ? "number text-error" : "number text-plus"}>{showWithSign(data.profit)}</p>
          <p>заработок на проданном товаре</p>
        </div>
      </section>

      <Link to="/wholesalers" className="debt">
        <h2>Долг оптовиков</h2>
        <p className="number">{showMoney(data.debt.total)}</p>
        <p>должников: {data.debt.debtorsCount}</p>
        <p className="flex items-center gap-1 font-medium">Подробнее <ArrowRightIcon /></p>
      </Link>
    </div>
  );
}
