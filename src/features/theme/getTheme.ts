import { cookies } from "next/headers";
import type { Theme } from "./theme";

export async function взятьТему(): Promise<Theme> {
  const store = await cookies();

  if (store.get("theme")?.value === "light") return "light";
  return "dark";
}
