import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  if (!request.nextUrl.pathname.startsWith("/admin")) return NextResponse.next();
  if (
    process.env.ADMIN_LOCAL_BYPASS !== "false" &&
    ["localhost", "127.0.0.1", "::1"].includes(request.nextUrl.hostname)
  ) {
    return NextResponse.next();
  }

  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;

  if (!username || !password) {
    return new NextResponse("Admin is locked. Set ADMIN_USERNAME and ADMIN_PASSWORD.", { status: 503 });
  }

  const auth = request.headers.get("authorization");
  if (auth?.startsWith("Basic ")) {
    const [user, pass] = atob(auth.slice(6)).split(":");
    if (user === username && pass === password) return NextResponse.next();
  }

  return new NextResponse("Authentication required.", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="TalentXcel Admin"' }
  });
}

export const config = {
  matcher: ["/admin/:path*"]
};
