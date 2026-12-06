import { withAuth } from 'next-auth/middleware';

/**
 * Demo mode: when no database is configured the app has no accounts to sign in
 * with, so workspace routes are left open and render illustrative data.
 * As soon as DATABASE_URL is set, normal role-based protection applies.
 */
const demoMode = !process.env.DATABASE_URL;

export default withAuth({
  pages: { signIn: '/login' },
  callbacks: {
    authorized: ({ token, req }) => {
      if (demoMode) return true;
      const path = req.nextUrl.pathname;
      if (path.startsWith('/admin')) return token?.role === 'ADMIN';
      if (path.startsWith('/brands/dashboard')) return token?.role === 'BRAND' || token?.role === 'ADMIN';
      if (path.startsWith('/influencer/dashboard')) {
        return token?.role === 'INFLUENCER' || token?.role === 'CREATOR' || token?.role === 'ADMIN';
      }
      return Boolean(token);
    },
  },
});

export const config = {
  matcher: ['/admin/:path*', '/brands/dashboard/:path*', '/influencer/dashboard/:path*'],
};
