"use server";

import { revalidatePath } from "next/cache";
import { api, взятьВсе, взятьСтраницы } from "../../shared/api/api";
import { взятьОшибку } from "../../shared/api/getError";
import type { Answer, List, Movement, Product, ProductDetails, ProductInput } from "../../shared/api/types";

export async function взятьТовары(search: string, pages: number): Promise<Answer<List<Product>>> {
  try {
    const data = await взятьСтраницы<Product>("/products", { search }, pages);
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

export async function взятьВсеТовары(): Promise<Answer<Product[]>> {
  try {
    const data = await взятьВсе<Product>("/products");
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

export async function взятьТовар(id: string): Promise<Answer<ProductDetails>> {
  try {
    const { data } = await api.get<ProductDetails>("/products/" + id);
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

export async function взятьДвижения(id: string, pages: number): Promise<Answer<List<Movement>>> {
  try {
    const data = await взятьСтраницы<Movement>("/products/" + id + "/movements", {}, pages);
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

export async function создатьТовар(product: ProductInput): Promise<Answer<Product>> {
  try {
    const { data } = await api.post<Product>("/products", product);
    revalidatePath("/", "layout");
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

export async function обновитьТовар(id: string, product: ProductInput): Promise<Answer<Product>> {
  try {
    const { data } = await api.patch<Product>("/products/" + id, product);
    revalidatePath("/", "layout");
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}
