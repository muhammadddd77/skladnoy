import { cookies } from "next/headers";
import type { Theme } from "../features/theme";
import type { User } from "../shared/api/types";

export async function getUser(): Promise<User | null> {
  const store = await cookies();
  const user = store.get("user")?.value;
  return user ? JSON.parse(user) : null;
}

export async function getTheme(): Promise<Theme> {
  const store = await cookies();
  if (store.get("theme")?.value === "light") return "light";
  return "dark";
}
