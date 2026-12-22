import { NextRequest, NextResponse } from "next/server";
import { ADMIN_PATH, SESSION_COOKIE, verifySessionToken } from "@/lib/auth";

const CONSOLE_PREFIX = "/console";
const SECRET_PREFIX = `/${ADMIN_PATH}`;

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Skip API and internal assets
  if (pathname.startsWith("/api/") || pathname.startsWith("/_next")) {
    return NextResponse.next();
  }

  // Secret path family -> internal console routes (URL stays secret)
  if (pathname === SECRET_PREFIX || pathname.startsWith(`${SECRET_PREFIX}/`)) {
    const sub = pathname.slice(SECRET_PREFIX.length); // "" | "/dashboard" | ...
    if (sub === "/dashboard") {
      const token = req.cookies.get(SESSION_COOKIE)?.value;
      const user = await verifySessionToken(token);
      if (!user) {
        return NextResponse.redirect(new URL(SECRET_PREFIX, req.url));
      }
    }
    return NextResponse.rewrite(new URL(`${CONSOLE_PREFIX}${sub}`, req.url));
  }

  // Direct /console access is hidden (redirects home)
  if (pathname === CONSOLE_PREFIX || pathname.startsWith(`${CONSOLE_PREFIX}/`)) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|images/|icon.png|favicon.ico|robots.txt).*)"],
};
