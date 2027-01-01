import type { Sale } from "../../shared/api/types";
import { показатьДеньги } from "../../shared/lib/format";
import { показатьТоварыПродажи } from "./showSaleItems";

export default function SoldCheck({ sale }: { sale: Sale }) {
  return (
    <div role="status" className="sold">
      <p className="text-gray">Продано на</p>
      <p className="big-sum paper-good">{показатьДеньги(sale.total)}</p>
      <p className="wrap-anywhere">{показатьТоварыПродажи(sale)}</p>
      <div className="sold-list" aria-hidden="true">{показатьТоварыПродажи(sale)}</div>
    </div>
  );
}
