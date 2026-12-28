import { getAll } from "../../shared/api/client";
import type { Order, OrderStatus } from "../../shared/api/types";

export function getOrders(status?: OrderStatus) {
  return getAll<Order>("/orders", { status });
}
