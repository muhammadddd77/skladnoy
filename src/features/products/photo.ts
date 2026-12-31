"use server";

import { existsSync, statSync } from "fs";
import { mkdir, writeFile } from "fs/promises";
import { revalidatePath } from "next/cache";
import sharp from "sharp";
import { api } from "../../shared/api/api";
import { getError } from "../../shared/api/getError";
import type { Answer } from "../../shared/api/types";

export async function getPhoto(id: string) {
  const file = "photos/" + id + ".webp";

  if (!existsSync(file)) return "";
  return "/photos/" + id + "?" + Math.round(statSync(file).mtimeMs);
}

export async function postPhoto(id: string, form: FormData): Promise<Answer<string>> {
  try {
    await api.get("/products/" + encodeURIComponent(id));
  } catch (error) {
    return getError(error);
  }

  try {
    const photo = form.get("photo") as File;
    const image = await sharp(await photo.arrayBuffer()).rotate().resize({ width: 1200, withoutEnlargement: true }).webp({ quality: 90 }).toBuffer();

    await mkdir("photos", { recursive: true });
    await writeFile("photos/" + id + ".webp", image);
  } catch {
    return { error: "Фото не сохранилось. Выберите другое: JPG, PNG или WebP" };
  }

  revalidatePath("/", "layout");
  return { data: id };
}
