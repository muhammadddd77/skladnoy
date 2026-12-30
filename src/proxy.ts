import axios from "axios";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { cookieSettings, tokenSettings } from "./shared/api/cookieSettings";
import type { Tokens, User } from "./shared/api/types";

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

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const savedUser = request.cookies.get("user")?.value;

  function go(address: string) {
    return NextResponse.redirect(new URL(address, request.url));
  }

  if (path === "/logout") {
    const isPage = request.headers.get("accept")?.includes("text/html");
    const response = isPage ? go("/login") : new NextResponse();

    response.cookies.delete("accessToken");
    response.cookies.delete("refreshToken");
    response.cookies.delete("user");
    return response;
  }

  if (!savedUser && path === "/login") return;
  if (!savedUser) return go("/login");

  const user: User = JSON.parse(savedUser);
  const isPos = path.startsWith("/pos");

  if (path === "/login" && user.role === "CASHIER") return go("/pos");
  if (path === "/login") return go("/");
  if (path === "/forbidden") return openPage(request);
  if (user.role === "CASHIER" && !isPos) return go("/forbidden");
  if (user.role === "ADMIN" && isPos) return go("/forbidden");

  return openPage(request);
}

export const config = {
  matcher: "/((?!_next|favicon.svg|n/|z/).*)",
};
