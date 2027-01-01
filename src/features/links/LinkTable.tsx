import type { LinkStatus, OrderLink } from "../../shared/api/types";
import { показатьДату } from "../../shared/lib/format";
import Badge from "../../shared/ui/Badge";
import CopyButton from "./CopyButton";
import LinkSwitch from "./LinkSwitch";

type Props = {
  links: OrderLink[];
  site: string;
};

function LinkBadge({ status }: { status: LinkStatus }) {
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
            <td className="left font-medium">{link.wholesaler?.name || "Без имени"}</td>
            <td className="words phone-3 phone-small"><span className="phone-only">Товаров: </span>{link.itemsCount}</td>
            <td className="words phone-hide">{показатьДату(link.createdAt)}</td>
            <td className="words phone-2 phone-small"><span className="phone-only">Срок: </span>{link.expiresAt ? показатьДату(link.expiresAt) : "без срока"}</td>
            <td className="words phone-1"><LinkBadge status={link.status} /></td>
            <td className="wide phone-last">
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
