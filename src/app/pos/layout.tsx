import type { ReactNode } from "react";
import { взятьЧеловека } from "../../features/auth/getUser";
import { взятьТему } from "../../features/theme/getTheme";
import PosLayout from "../../shared/layout/PosLayout";

export default async function Layout({ children }: { children: ReactNode }) {
  return <PosLayout user={await взятьЧеловека()} theme={await взятьТему()}>{children}</PosLayout>;
}
