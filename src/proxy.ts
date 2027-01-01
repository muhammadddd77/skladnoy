import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { cookieSettings, tokenSettings } from "./shared/api/cookieSettings";
import { забытьТокены, взятьНовыеТокены } from "./shared/api/getNewTokens";
import type { User } from "./shared/api/types";
import { этоИнтернет } from "./shared/lib/isInternet";

const openPages = ["/login", "/logout", "/forbidden"];

function пропуститьЗапрос(request: NextRequest, token: string) {
  const headers = new Headers(request.headers);

  headers.set("Authorization", "Bearer " + token);
  return NextResponse.next({ request: { headers } });
}

async function открытьСтраницу(request: NextRequest) {
  const token = request.cookies.get("accessToken")?.value;
  const refreshToken = request.cookies.get("refreshToken")?.value || "";

  if (token) return пропуститьЗапрос(request, token);

  try {
    const tokens = await взятьНовыеТокены(refreshToken);
    const response = пропуститьЗапрос(request, tokens.accessToken);

    response.cookies.set("accessToken", tokens.accessToken, tokenSettings);
    response.cookies.set("refreshToken", tokens.refreshToken, cookieSettings);
    return response;
  } catch {
    забытьТокены(refreshToken);
    return NextResponse.next();
  }
}

function перейти(request: NextRequest, address: string) {
  return NextResponse.redirect(new URL(address, request.url));
}

function закрытьДляИнтернета() {
  return new NextResponse("Эта страница открывается только на компьютере владельца", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

function выйти(request: NextRequest) {
  const isPage = request.headers.get("accept")?.includes("text/html");
  const response = isPage ? перейти(request, "/login") : new NextResponse();

  response.cookies.delete("accessToken");
  response.cookies.delete("refreshToken");
  response.cookies.delete("user");
  return response;
}

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const savedUser = request.cookies.get("user")?.value;
  const host = request.headers.get("host") || "";

  const isPos = path.startsWith("/pos");
  const isOpen = isPos || openPages.includes(path);

  if (этоИнтернет(host) && path === "/") return перейти(request, "/pos");
  if (этоИнтернет(host) && !isOpen) return закрытьДляИнтернета();

  if (path === "/logout") return выйти(request);

  if (!savedUser && path === "/login") return;
  if (!savedUser) return перейти(request, "/login");

  const user: User = JSON.parse(savedUser);

  if (path === "/login" && user.role === "CASHIER") return перейти(request, "/pos");
  if (path === "/login") return перейти(request, "/");
  if (path === "/forbidden") return открытьСтраницу(request);
  if (user.role === "CASHIER" && !isPos) return перейти(request, "/forbidden");
  if (user.role === "ADMIN" && isPos) return перейти(request, "/forbidden");

  return открытьСтраницу(request);
}

export const config = {
  matcher: "/((?!_next|favicon.svg|photos/|n/|z/).*)",
};
