import type { ReactNode } from "react";
import AdminLayout from "../../shared/layout/AdminLayout";
import { getTheme } from "../cookies";

export default async function Layout({ children }: { children: ReactNode }) {
  return <AdminLayout theme={await getTheme()}>{children}</AdminLayout>;
}
