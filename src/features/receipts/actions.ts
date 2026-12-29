"use server";

import { request } from "../../shared/api/request";
import type { ReceiptDetails, ReceiptInput } from "../../shared/api/types";

export async function postReceipt(receipt: ReceiptInput) {
  return request<ReceiptDetails>("post", "/receipts", receipt);
}
