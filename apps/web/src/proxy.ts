import { getSessionCookie } from 'better-auth/cookies';
import { type NextRequest, NextResponse } from 'next/server';

/**
 * Optimistische Prüfung nur anhand des Cookies (schnell, ohne Datenbank).
 * Die echte Prüfung passiert serverseitig in requireUser().
 */
export function proxy(request: NextRequest): NextResponse {
  if (getSessionCookie(request) !== null) {
    return NextResponse.next();
  }
  const loginUrl = new URL('/login', request.url);
  loginUrl.searchParams.set('next', request.nextUrl.pathname + request.nextUrl.search);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ['/campaigns/:path*', '/characters/:path*', '/compendium/:path*', '/homebrew/:path*'],
};
