import { NextRequest, NextResponse } from 'next/server';
import { checkSession } from '@/lib/api/serverApi';

const privateRoutes = ['/profile', '/notes'];
const publicRoutes = ['/sign-in', '/sign-up'];

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const accessToken = req.cookies.get('accessToken')?.value;
  const refreshToken = req.cookies.get('refreshToken')?.value;

  const isPrivateRoute = privateRoutes.some(route =>
    pathname === route || pathname.startsWith(route + '/')
  );
  const isPublicRoute = publicRoutes.includes(pathname);

  try {
    if (!accessToken && refreshToken) {
   
      const user = await checkSession(); 
      if (!user) {

        if (isPrivateRoute) return NextResponse.redirect(new URL('/sign-in', req.url));
        return NextResponse.next();
      }

      if (isPublicRoute) return NextResponse.redirect(new URL('/profile', req.url));
    }

    if (!accessToken) {

      if (isPrivateRoute) return NextResponse.redirect(new URL('/sign-in', req.url));
      return NextResponse.next();
    }

    if (isPublicRoute) return NextResponse.redirect(new URL('/profile', req.url));
    return NextResponse.next();
  } catch {
    if (isPrivateRoute) return NextResponse.redirect(new URL('/sign-in', req.url));
    return NextResponse.next();
  }
}

export const config = {
  matcher: ['/profile/:path*', '/notes/:path*', '/sign-in', '/sign-up'],
};
