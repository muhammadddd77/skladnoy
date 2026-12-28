import { Navigate, Outlet } from "react-router";
import type { Role } from "../shared/api/types";
import { useUserStore } from "../shared/lib/userStore";
export default function CheckRole({ role }: { role: Role }) {
  const user = useUserStore((state) => state.user);

  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== role) return <Navigate to="/forbidden" replace />;
  return <Outlet />;
}
