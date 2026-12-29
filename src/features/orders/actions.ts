"use server";

import { getAll } from "../../shared/api/request";
import type { Order, OrderStatus } from "../../shared/api/types";

export async function getOrders(status?: OrderStatus) {
  return getAll<Order>("/orders", { status });
}
