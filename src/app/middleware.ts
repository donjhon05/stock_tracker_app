import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  const token = req.cookies.get('token')?.value;

  const protectedRoutes = ['/dashboard', '/tasks', '/settings'];

  
  if (protectedRoutes.some(path => req.nextUrl.pathname.startsWith(path))) {
    if (!token) return NextResponse.redirect(new URL('/login', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/tasks/:path*', '/settings/:path*']
};
