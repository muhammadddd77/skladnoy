import type { ReactNode } from "react";
import { AuthLayout } from "../../features/auth";
import { getTheme } from "../../features/theme/getTheme";

export default async function Layout({ children }: { children: ReactNode }) {
  return <AuthLayout theme={await getTheme()}>{children}</AuthLayout>;
}
