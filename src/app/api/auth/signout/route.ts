import { NextResponse } from 'next/server';

/**
 * Link-target sign-out. NextAuth exposes a POST endpoint for this, so the
 * dashboard link lands here and is redirected to the confirmation page.
 */
export function GET(req: Request) {
  return NextResponse.redirect(new URL('/api/auth/signout', req.url));
}
