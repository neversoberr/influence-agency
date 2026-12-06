import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — influencer marketing agency`,
    short_name: 'GATEZERO',
    description: site.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#0B0F00',
    theme_color: '#C8FF00',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }],
  };
}
