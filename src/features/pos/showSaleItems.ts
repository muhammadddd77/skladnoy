import type { Sale } from "../../shared/api/types";

export function показатьТоварыПродажи(sale: Sale) {
  return sale.items.map((item) => item.product.name + " × " + item.quantity).join(", ");
}
