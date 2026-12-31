import type { OrderDetails } from "../../shared/api/types";
import { showMoney } from "../../shared/lib/format";

export function getCancelText(order: OrderDetails) {
  return "Здравствуйте, " + order.contactName + "! Ваш заказ " + order.number + " на " + showMoney(order.total) + " отменён. Чтобы заказать снова, отправьте новый заказ по ссылке или свяжитесь с нами.";
}
