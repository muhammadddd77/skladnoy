import { cookies } from "next/headers";
import type { User } from "../../shared/api/types";

export async function взятьЧеловека(): Promise<User | null> {
  const store = await cookies();
  const savedUser = store.get("user")?.value;

  if (!savedUser) return null;
  return JSON.parse(savedUser);
}
