import type { OrderDetails } from "../../shared/api/types";
import { showMoney } from "../../shared/lib/format";

export function getOrderText(order: OrderDetails) {
  const start = "Здравствуйте, " + order.contactName + "! Ваш заказ " + order.number + " на " + showMoney(order.total);

  if (order.status === "NEW") return start + " принят. Мы напишем, когда отправим товар.";
  if (order.status === "SHIPPED") return start + " отправлен, товар в пути. Сумма записана в долг.";
  if (order.status === "COMPLETED") return start + " завершён. Спасибо за покупку!";
  return start + " отменён. Чтобы заказать снова, отправьте новый заказ по ссылке или свяжитесь с нами.";
}
