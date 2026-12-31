import type { ReactNode } from "react";
import { getUser } from "../../features/auth/getUser";
import { getTheme } from "../../features/theme/getTheme";
import PosLayout from "../../shared/layout/PosLayout";

export default async function Layout({ children }: { children: ReactNode }) {
  return <PosLayout user={await getUser()} theme={await getTheme()}>{children}</PosLayout>;
}
