import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { checkSessionForProxy } from "@/lib/api/serverApi";

const privateRoutes = ["/profile", "/notes"];
const publicRoutes = ["/sign-in", "/sign-up"];

function applySetCookie(res: NextResponse, setCookie: string[]) {
  for (const cookie of setCookie) {
    res.headers.append("set-cookie", cookie);
  }
  return res;
}

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken")?.value;
  const refreshToken = cookieStore.get("refreshToken")?.value;

  const isPrivateRoute = privateRoutes.some(
    (route) => pathname === route || pathname.startsWith(route + "/")
  );
  const isPublicRoute = publicRoutes.includes(pathname);

  if (!accessToken && refreshToken) {
    const cookieHeader = cookieStore
      .getAll()
      .map((c) => `${c.name}=${c.value}`)
      .join("; ");

    const { isSessionValid, setCookie } = await checkSessionForProxy(cookieHeader);

    if (!isSessionValid && isPrivateRoute) {
      const res = NextResponse.redirect(new URL("/sign-in", req.url));
      return setCookie.length ? applySetCookie(res, setCookie) : res;
    }

    if (isSessionValid && isPublicRoute) {
      const res = NextResponse.redirect(new URL("/profile", req.url));
      return setCookie.length ? applySetCookie(res, setCookie) : res;
    }

    const res = NextResponse.next();
    return setCookie.length ? applySetCookie(res, setCookie) : res;
  }

  if (!accessToken && isPrivateRoute) {
    return NextResponse.redirect(new URL("/sign-in", req.url));
  }

  if (accessToken && isPublicRoute) {
    return NextResponse.redirect(new URL("/profile", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/profile/:path*", "/notes/:path*", "/sign-in", "/sign-up"],
};
