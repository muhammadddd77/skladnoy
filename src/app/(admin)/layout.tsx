import type { ReactNode } from "react";
import { взятьЧеловека } from "../../features/auth/getUser";
import { взятьГлавную } from "../../features/dashboard";
import { взятьТему } from "../../features/theme/getTheme";
import AdminLayout from "../../shared/layout/AdminLayout";
import { взятьЭтотМесяц } from "../../shared/lib/format";

export default async function Layout({ children }: { children: ReactNode }) {
  const user = await взятьЧеловека();
  const theme = await взятьТему();
  const { data } = await взятьГлавную(взятьЭтотМесяц());

  return <AdminLayout user={user} theme={theme} newOrders={data?.newOrdersCount || 0} newReturns={data?.pendingReturnsCount || 0}>{children}</AdminLayout>;
}
