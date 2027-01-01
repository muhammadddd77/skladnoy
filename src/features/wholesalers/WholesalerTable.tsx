import Link from "next/link";
import type { Wholesaler } from "../../shared/api/types";
import { показатьДеньги } from "../../shared/lib/format";
import { показатьТелефон } from "../../shared/lib/phone";

export default function WholesalerTable({ wholesalers }: { wholesalers: Wholesaler[] }) {
  const biggest = Math.max(...wholesalers.map((item) => item.debt));

  return (
    <table className="list">
      <thead>
        <tr>
          <th>Оптовик</th>
          <th className="words">Телефон</th>
          <th>Отгружено</th>
          <th>Оплачено</th>
          <th>Долг</th>
        </tr>
      </thead>
      <tbody>
        {wholesalers.map((item) => (
          <tr key={item.id}>
            <td className="left">
              <Link href={"/wholesalers/" + item.id} className="product-link">{item.name}</Link>
              <p className="text-sm text-gray">{[item.shopName, item.city].filter(Boolean).join(", ")}</p>
            </td>
            <td className="words phone-2">{показатьТелефон(item.phone)}</td>
            <td className="phone-hide">{показатьДеньги(item.shippedTotal)}</td>
            <td className="phone-hide">{показатьДеньги(item.paidTotal)}</td>
            <td className="phone-1">
              {item.debt > 0 && <b className="text-[17px] font-semibold text-sand">{показатьДеньги(item.debt)}</b>}
              {item.debt > 0 && <progress value={item.debt} max={biggest} aria-hidden="true" />}
              {item.debt === 0 && <span className="text-gray">Нет долга</span>}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
