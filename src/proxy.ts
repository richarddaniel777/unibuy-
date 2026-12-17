import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

function isPathOrChild(pathname: string, basePath: string): boolean {
  return pathname === basePath || pathname.startsWith(`${basePath}/`);
}

function redirectWithCookies(
  response: NextResponse,
  destination: URL,
): NextResponse {
  const redirectResponse = NextResponse.redirect(destination);

  response.cookies.getAll().forEach((cookie) => {
    redirectResponse.cookies.set(cookie);
  });

  ["cache-control", "expires", "pragma"].forEach((name) => {
    const value = response.headers.get(name);
    if (value) {
      redirectResponse.headers.set(name, value);
    }
  });

  return redirectResponse;
}

export async function proxy(request: NextRequest) {
  const { response, user } = await updateSession(request);
  const { pathname, search } = request.nextUrl;
  if (pathname === "/reset-password" && !user) {
    return redirectWithCookies(
      response,
      new URL("/forgot-password?error=link_invalid", request.url),
    );
  }

  const isProtectedPath =
    isPathOrChild(pathname, "/dashboard") ||
    isPathOrChild(pathname, "/onboarding");

  if (isProtectedPath && !user) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", `${pathname}${search}`);
    return redirectWithCookies(response, loginUrl);
  }

  if (user && (pathname === "/login" || pathname === "/signup")) {
    return redirectWithCookies(response, new URL("/dashboard", request.url));
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
