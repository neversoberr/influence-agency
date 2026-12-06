/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['localhost', 'images.unsplash.com'],
  },
  async redirects() {
    // Consolidated routes that moved during the GATEZERO rebuild.
    return [
      { source: '/roster', destination: '/creators', permanent: true },
      { source: '/roster/:id', destination: '/creators/:id', permanent: true },
      { source: '/genres/:niche', destination: '/niches/:niche', permanent: true },
      { source: '/book', destination: '/brief', permanent: true },
      { source: '/for-bookers', destination: '/for-brands', permanent: true },
      { source: '/for-artists', destination: '/for-creators', permanent: true },
      { source: '/artists/apply', destination: '/creators/apply', permanent: true },
      { source: '/artists/join', destination: '/creators/join', permanent: true },
      { source: '/clients/dashboard', destination: '/brands/dashboard', permanent: true },
      { source: '/clients/dashboard/:path*', destination: '/brands/dashboard/:path*', permanent: true },
      { source: '/artists/dashboard', destination: '/influencer/dashboard', permanent: true },
      { source: '/artists/dashboard/:path*', destination: '/influencer/dashboard/:path*', permanent: true },
      { source: '/legal/artist-terms', destination: '/legal/creator-terms', permanent: true },
      { source: '/campaigns', destination: '/brands/dashboard/campaigns', permanent: true },
    ];
  },
};

module.exports = nextConfig;
