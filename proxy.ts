import { NextRequest, NextResponse } from "next/server";
import { auth0 } from "./lib/auth0";

export const proxy = async (request: NextRequest): Promise<any> => {
  const auth0Response = await auth0.middleware(request);
  if (request.nextUrl.pathname.startsWith("/auth")) {
    console.log(auth0Response);
    return auth0Response ?? NextResponse.next();
  }
  const headers = new Headers(request.headers);

  const session = await auth0.getSession(request);

  if (!session) {
    return NextResponse.redirect(new URL("/auth/login", request.url));
  }

  headers.set("app-user-name", session.user.name ?? "");
  headers.set("app-user-email", session.user.email ?? "");
  debugger;
  headers.set("app-user-avatar", session.user.picture ?? "");

  return (
    // auth0Response ??
    NextResponse.next({
      request: {
        headers: headers,
      },
    })
  );
};
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
