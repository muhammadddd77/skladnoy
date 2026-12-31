import type { OrderStatus } from "../../shared/api/types";
import Badge from "../../shared/ui/Badge";

export default function OrderBadge({ status }: { status: OrderStatus }) {
  if (status === "NEW") return <Badge color="sand">Новый</Badge>;
  if (status === "SHIPPED") return <Badge color="gray">Отправлен</Badge>;
  if (status === "COMPLETED") return <Badge color="green">Завершён</Badge>;
  return <Badge color="red">Отменён</Badge>;
}
