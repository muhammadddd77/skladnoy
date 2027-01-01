import type { ShipmentDetails } from "../../shared/api/types";
import { показатьДеньги, показатьКоличество } from "../../shared/lib/format";

export function взятьТекстПисьма(shipment: ShipmentDetails) {
  const lines = shipment.items.slice(0, 15).map((item) => item.product.name + ": " + показатьКоличество(item.quantity) + " по " + показатьДеньги(item.price) + " = " + показатьДеньги(item.sum));

  if (shipment.items.length > 15) lines.push("И ещё товаров: " + (shipment.items.length - 15));

  return "Здравствуйте, " + shipment.recipient.name + "!\n\nВаша накладная " + shipment.number + ":\n" + lines.join("\n") + "\n\nИтого: " + показатьДеньги(shipment.total);
}
