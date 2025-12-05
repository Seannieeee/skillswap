// middleware.ts 
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const protectedRoutes = ['/dashboard', '/profile', '/swaps', '/skills', '/messages'];
const authRoutes = ['/login', '/register', '/auth'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Read cookies
  const token = request.cookies.get('auth-token')?.value;
  const isAuthenticated = !!token;

  const isProtected = protectedRoutes.some(route =>
    pathname.startsWith(route)
  );

  const isAuthPage = authRoutes.some(route =>
    pathname.startsWith(route)
  );

  // 1. Unauthenticated users → protected routes
  if (isProtected && !isAuthenticated) {
    const redirectUrl = new URL('/login', request.url);
    redirectUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(redirectUrl);
  }

  // 2. Authenticated users → prevent accessing /login /register
  if (isAuthPage && isAuthenticated) {
    const redirect = request.nextUrl.searchParams.get('redirect') || '/dashboard';
    return NextResponse.redirect(new URL(redirect, request.url));
  }

  // 3. Add custom headers for all responses
  const locale = request.cookies.get('locale')?.value || 'en';
  
  const response = NextResponse.next();
  response.headers.set('x-user-locale', locale);
  response.headers.set('x-pathname', pathname);
  
  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public (public files)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|public).*)',
  ],
};