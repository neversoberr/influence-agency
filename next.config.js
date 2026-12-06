/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['localhost', 'images.unsplash.com'],
  },
  async redirects() {
    // Legacy influencer-agency URLs → GATEZERO equivalents, so old links and
    // search results keep landing somewhere useful.
    return [
      { source: '/influencers', destination: '/roster', permanent: true },
      { source: '/influencers/:id', destination: '/roster/:id', permanent: true },
      { source: '/niches/:niche', destination: '/genres/:niche', permanent: true },
      { source: '/brief', destination: '/book', permanent: true },
      { source: '/for-brands', destination: '/for-bookers', permanent: true },
      { source: '/for-creators', destination: '/for-artists', permanent: true },
      { source: '/creators/apply', destination: '/artists/apply', permanent: true },
      { source: '/creators/join', destination: '/artists/join', permanent: true },
      { source: '/brands/dashboard', destination: '/clients/dashboard', permanent: true },
      { source: '/brands/dashboard/:path*', destination: '/clients/dashboard/:path*', permanent: true },
      { source: '/influencer/dashboard', destination: '/artists/dashboard', permanent: true },
      { source: '/influencer/dashboard/:path*', destination: '/artists/dashboard/:path*', permanent: true },
      { source: '/campaigns', destination: '/clients/dashboard/campaigns', permanent: true },
      { source: '/legal/creator-terms', destination: '/legal/artist-terms', permanent: true },
    ];
  },
};

module.exports = nextConfig;
