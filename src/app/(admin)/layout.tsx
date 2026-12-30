import type { ReactNode } from "react";
import { getUser } from "../../features/auth/getUser";
import { getDashboard } from "../../features/dashboard";
import { getTheme } from "../../features/theme/getTheme";
import AdminLayout from "../../shared/layout/AdminLayout";
import { getCurrentMonth } from "../../shared/lib/format";

export default async function Layout({ children }: { children: ReactNode }) {
  const user = await getUser();
  const theme = await getTheme();
  const { data } = await getDashboard(getCurrentMonth());

  return <AdminLayout user={user} theme={theme} newOrders={data?.newOrdersCount || 0} newReturns={data?.pendingReturnsCount || 0}>{children}</AdminLayout>;
}
