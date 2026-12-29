"use server";

import { request } from "../../shared/api/request";
import type { List, Movement, Product, ProductDetails, ProductInput } from "../../shared/api/types";

export async function getProducts(search: string, cursor: string | null) {
  return request<List<Product>>("get", "/products", { search, cursor });
}

export async function getProduct(id: string) {
  return request<ProductDetails>("get", "/products/" + id);
}

export async function getMovements(id: string, cursor: string | null) {
  return request<List<Movement>>("get", "/products/" + id + "/movements", { cursor });
}

export async function postProduct(product: ProductInput) {
  return request<Product>("post", "/products", product);
}

export async function patchProduct(id: string, product: ProductInput) {
  return request<Product>("patch", "/products/" + id, product);
}
