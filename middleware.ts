import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Session cookie name - must match Better Auth config
 * Note: Cannot import from lib/auth.ts due to Edge runtime limitations
 */
const SESSION_COOKIE_NAME = 'better-auth.session_token';

/**
 * Middleware for route protection
 * Redirects unauthenticated users to login page for protected routes
 */
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protected routes that require authentication
  const protectedRoutes = ['/dashboard', '/dang-vien', '/tai-lieu', '/bao-cao'];

  // Check if current path is protected
  const isProtectedRoute = protectedRoutes.some((route) => pathname.startsWith(route));

  if (isProtectedRoute) {
    // Check for session cookie
    const sessionCookie = request.cookies.get(SESSION_COOKIE_NAME);

    if (!sessionCookie) {
      // Redirect to login if no session
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('callbackUrl', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Redirect authenticated users away from auth pages
  const authRoutes = ['/login', '/register'];
  const isAuthRoute = authRoutes.some((route) => pathname === route);

  if (isAuthRoute) {
    const sessionCookie = request.cookies.get(SESSION_COOKIE_NAME);
    if (sessionCookie) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/dang-vien/:path*', '/tai-lieu/:path*', '/bao-cao/:path*', '/login', '/register'],
};
