import type { Result } from "./request";

export async function getData<T>(answer: Promise<Result<T>>) {
  const result = await answer;

  if (result.error) {
    const error = new Error(result.error);
    error.name = "ServerError";
    throw error;
  }

  return result.data as T;
}
