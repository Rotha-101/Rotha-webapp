import { NextResponse, type NextRequest } from "next/server";

// Optimistic gate for /admin: a request with no session cookie at all goes
// straight to the login page instead of rendering an admin shell first. It
// does NOT verify the session — no database access here, and proxy matching
// can be bypassed (server actions post to the page route). Every admin page
// and server action re-checks through src/lib/auth/dal.ts.
//
// The cookie name is restated rather than imported: dal.ts is server-only and
// pulls in the database client, which the proxy must not bundle.
const SESSION_COOKIE = "admin_session";

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const isLogin = pathname === "/admin/login";

  if (!isLogin && !request.cookies.has(SESSION_COOKIE)) {
    const login = new URL("/admin/login", request.url);
    login.searchParams.set("next", pathname + search);
    return NextResponse.redirect(login);
  }

  const response = NextResponse.next();
  // Belt and braces with the admin layout's robots metadata: non-HTML
  // responses (redirects, errors) carry no <meta>.
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
