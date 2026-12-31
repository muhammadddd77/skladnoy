import type { ShipmentDetails } from "../../shared/api/types";
import { showMoney, showQty } from "../../shared/lib/format";

export function getMailText(shipment: ShipmentDetails) {
  const lines = shipment.items.slice(0, 15).map((item) => item.product.name + ": " + showQty(item.quantity) + " по " + showMoney(item.price) + " = " + showMoney(item.sum));

  if (shipment.items.length > 15) lines.push("И ещё товаров: " + (shipment.items.length - 15));

  return "Здравствуйте, " + shipment.recipient.name + "!\n\nВаша накладная " + shipment.number + ":\n" + lines.join("\n") + "\n\nИтого: " + showMoney(shipment.total);
}
