import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const path = request.nextUrl.pathname;

  // Home page always allow
  if (path === '/') {
    return NextResponse.next();
  }

  // Public paths (No authentication needed)
  const publicPaths = ['/login', '/register'];
  const isPublicPath = publicPaths.includes(path);

  // If no token and trying to access protected route
  if (!token && !isPublicPath) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // If token exists and trying to access login/register
  if (token && isPublicPath) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

export const config = {
  // ✅ 'assets' ko yahan add kar diya hai, taake /assets/logo.png middleware se bach jaye
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|sanity|studio|assets).*)',
  ],
};