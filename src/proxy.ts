import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import type { User } from "./shared/api/types";

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const savedUser = request.cookies.get("user")?.value;
  const user: User | null = savedUser ? JSON.parse(savedUser) : null;

  function go(address: string) {
    return NextResponse.redirect(new URL(address, request.url));
  }

  if (!user) {
    if (path === "/login") return;
    return go("/login");
  }

  if (path === "/forbidden") return;

  const isCashier = user.role === "CASHIER";
  const isPos = path.startsWith("/pos");

  if (path === "/login") return go(isCashier ? "/pos" : "/");
  if (isCashier !== isPos) return go("/forbidden");
}

export const config = {
  matcher: "/((?!_next|favicon.svg|z/).*)",
};
