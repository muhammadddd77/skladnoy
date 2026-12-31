import type { OrderLink } from "../../shared/api/types";
import { showDate } from "../../shared/lib/format";
import Badge from "../../shared/ui/Badge";
import CopyButton from "./CopyButton";
import LinkSwitch from "./LinkSwitch";

type Props = {
  links: OrderLink[];
  site: string;
};

function LinkBadge({ status }: { status: OrderLink["status"] }) {
  if (status === "ACTIVE") return <Badge color="green">Работает</Badge>;
  if (status === "DISABLED") return <Badge color="gray">Отключена</Badge>;
  return <Badge color="red">Срок истёк</Badge>;
}

export default function LinkTable({ links, site }: Props) {
  return (
    <table className="list">
      <thead>
        <tr>
          <th>Для кого</th>
          <th className="words">Товаров</th>
          <th className="words">Создана</th>
          <th className="words">Действует до</th>
          <th className="words">Статус</th>
          <th><span className="sr-only">Действия</span></th>
        </tr>
      </thead>
      <tbody>
        {links.map((link) => (
          <tr key={link.id}>
            <td className="left font-medium max-md:!col-span-1">{link.wholesaler?.name || "Без имени"}</td>
            <td className="words max-md:order-3 max-md:!text-right max-md:text-sm max-md:text-gray"><span className="md:hidden">Товаров: </span>{link.itemsCount}</td>
            <td className="words max-md:hidden">{showDate(link.createdAt)}</td>
            <td className="words max-md:order-2 max-md:text-sm max-md:text-gray"><span className="md:hidden">Срок: </span>{link.expiresAt ? showDate(link.expiresAt) : "без срока"}</td>
            <td className="words max-md:order-1 max-md:!text-right"><LinkBadge status={link.status} /></td>
            <td className="wide max-md:order-4 max-md:mt-2">
              <div className="list-buttons">
                {link.status === "ACTIVE" && <CopyButton address={site + "/z/" + link.token} className="button-dark" />}
                {link.status !== "EXPIRED" && <LinkSwitch link={link} />}
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
