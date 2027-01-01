import type { ReturnStatus } from "../../shared/api/types";
import Badge from "../../shared/ui/Badge";

export default function ReturnBadge({ status }: { status: ReturnStatus }) {
  if (status === "APPROVED") return <Badge color="green">Разрешён</Badge>;
  if (status === "REJECTED") return <Badge color="red">Отказано</Badge>;
  return <Badge color="sand">Ждёт</Badge>;
}
