import type { Sale } from "../../shared/api/types";
import { showMoney } from "../../shared/lib/format";
import { showSaleItems } from "./showSaleItems";

const leave = "pointer-events-none absolute inset-0 -translate-y-[120%] bg-(--paper) opacity-0 transition duration-400 ease-in starting:translate-y-0 starting:opacity-100 motion-reduce:hidden";

export default function SoldCheck({ sale }: { sale: Sale }) {
  return (
    <div role="status" className="relative mb-5 overflow-hidden tabular-nums">
      <p className="text-gray">Продано на</p>
      <p className="font-title text-[34px] leading-12 font-medium text-[#14703a]">{showMoney(sale.total)}</p>
      <p className="wrap-anywhere">{showSaleItems(sale)}</p>
      <div className={leave} aria-hidden="true">{showSaleItems(sale)}</div>
    </div>
  );
}
