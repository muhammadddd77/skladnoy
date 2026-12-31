import axios from "axios";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { cookieSettings, tokenSettings } from "./shared/api/cookieSettings";
import type { Tokens, User } from "./shared/api/types";
import { isInternet } from "./shared/lib/isInternet";

const openPages = ["/login", "/logout", "/forbidden"];
const refreshing: Record<string, Promise<Tokens>> = {};

async function postRefresh(refreshToken: string) {
  const { data } = await axios.post<Tokens>(process.env.API_URL + "/auth/refresh", { refreshToken });
  return data;
}

function getNewTokens(refreshToken: string) {
  if (!refreshing[refreshToken]) {
    refreshing[refreshToken] = postRefresh(refreshToken);
    setTimeout(() => delete refreshing[refreshToken], 10000);
  }

  return refreshing[refreshToken];
}

function sendRequest(request: NextRequest, token: string) {
  const headers = new Headers(request.headers);

  headers.set("Authorization", "Bearer " + token);
  return NextResponse.next({ request: { headers } });
}

async function openPage(request: NextRequest) {
  const token = request.cookies.get("accessToken")?.value;
  const refreshToken = request.cookies.get("refreshToken")?.value || "";

  if (token) return sendRequest(request, token);

  try {
    const tokens = await getNewTokens(refreshToken);
    const response = sendRequest(request, tokens.accessToken);

    response.cookies.set("accessToken", tokens.accessToken, tokenSettings);
    response.cookies.set("refreshToken", tokens.refreshToken, cookieSettings);
    return response;
  } catch {
    delete refreshing[refreshToken];
    return NextResponse.next();
  }
}

function go(request: NextRequest, address: string) {
  return NextResponse.redirect(new URL(address, request.url));
}

function closeForInternet() {
  return new NextResponse("Эта страница открывается только на компьютере владельца", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

function logout(request: NextRequest) {
  const isPage = request.headers.get("accept")?.includes("text/html");
  const response = isPage ? go(request, "/login") : new NextResponse();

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

  if (isInternet(host) && path === "/") return go(request, "/pos");
  if (isInternet(host) && !isOpen) return closeForInternet();

  if (path === "/logout") return logout(request);

  if (!savedUser && path === "/login") return;
  if (!savedUser) return go(request, "/login");

  const user: User = JSON.parse(savedUser);

  if (path === "/login" && user.role === "CASHIER") return go(request, "/pos");
  if (path === "/login") return go(request, "/");
  if (path === "/forbidden") return openPage(request);
  if (user.role === "CASHIER" && !isPos) return go(request, "/forbidden");
  if (user.role === "ADMIN" && isPos) return go(request, "/forbidden");

  return openPage(request);
}

export const config = {
  matcher: "/((?!_next|favicon.svg|photos/|n/|z/).*)",
};
