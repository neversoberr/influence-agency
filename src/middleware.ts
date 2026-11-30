import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth({
  callbacks: {
    authorized: ({ token, nexturl }) => {
      if (nexturl.pathname.startsWith('/admin')) {
        return token?.role === 'ADMIN';
      }
      return !!token;
    },
  },
});

export const config = {
  matcher: ['/admin/:path*', '/brands/dashboard/:path*', '/influencer/dashboard/:path*'],
};