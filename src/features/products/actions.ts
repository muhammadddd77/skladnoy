"use server";

import { revalidatePath } from "next/cache";
import { api, getAll, getPages } from "../../shared/api/api";
import { getError } from "../../shared/api/getError";
import type { Answer, List, Movement, Product, ProductDetails, ProductInput } from "../../shared/api/types";

export async function getProducts(search: string, pages: number): Promise<Answer<List<Product>>> {
  try {
    const data = await getPages<Product>("/products", { search }, pages);
    return { data };
  } catch (error) {
    return getError(error);
  }
}

export async function getAllProducts(): Promise<Answer<Product[]>> {
  try {
    const data = await getAll<Product>("/products");
    return { data };
  } catch (error) {
    return getError(error);
  }
}

export async function getProduct(id: string): Promise<Answer<ProductDetails>> {
  try {
    const { data } = await api.get<ProductDetails>("/products/" + id);
    return { data };
  } catch (error) {
    return getError(error);
  }
}

export async function getMovements(id: string, pages: number): Promise<Answer<List<Movement>>> {
  try {
    const data = await getPages<Movement>("/products/" + id + "/movements", {}, pages);
    return { data };
  } catch (error) {
    return getError(error);
  }
}

export async function postProduct(product: ProductInput): Promise<Answer<Product>> {
  try {
    const { data } = await api.post<Product>("/products", product);
    revalidatePath("/", "layout");
    return { data };
  } catch (error) {
    return getError(error);
  }
}

export async function patchProduct(id: string, product: ProductInput): Promise<Answer<Product>> {
  try {
    const { data } = await api.patch<Product>("/products/" + id, product);
    revalidatePath("/", "layout");
    return { data };
  } catch (error) {
    return getError(error);
  }
}
