import { MetadataRoute } from 'next'
 
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'StoneCore | AI Lab & SaaS Holding Company',
    short_name: 'StoneCore',
    description: 'StoneCore is an AI lab and holding company building a portfolio of SaaS products.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FAFAFA',
    theme_color: '#22C55E',
    icons: [
      {
        src: '/stonecore-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/stonecore-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  }
}
