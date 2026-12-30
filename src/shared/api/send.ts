import { noConnection } from "../lib/noConnection";
import type { Answer } from "./types";

export async function send<T>(action: Promise<Answer<T>>): Promise<Answer<T>> {
  try {
    return await action;
  } catch {
    return { error: noConnection };
  }
}
