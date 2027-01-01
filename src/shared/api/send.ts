import { noConnection } from "../lib/noConnection";
import type { Answer } from "./types";

export async function отправить<T>(action: Promise<Answer<T>>): Promise<Answer<T>> {
  try {
    return await action;
  } catch {
    return { error: noConnection };
  }
}
